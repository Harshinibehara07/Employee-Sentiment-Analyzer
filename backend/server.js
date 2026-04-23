const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/sentimentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

// Schema
const feedbackSchema = new mongoose.Schema({
  text: String,
  sentiment: String,
  createdAt: { type: Date, default: Date.now }
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

// 🔥 Sentiment Logic (with negation handling)
function analyzeSentiment(text) {
  const t = text.toLowerCase();

  const positiveWords = [
    "good", "great", "excellent", "happy", "amazing", "nice", "love"
  ];

  const negativeWords = [
    "bad", "worst", "poor", "sad", "stress", "tired",
    "too much workload", "overwork", "overloaded", "pressure"
  ];

  // Negation handling FIRST
  if (
    t.includes("not bad") ||
    t.includes("not that bad") ||
    t.includes("not too bad")
  ) {
    return "Neutral";
  }

  if (
    t.includes("not good") ||
    t.includes("not happy")
  ) {
    return "Negative";
  }

  // Negative check
  for (let word of negativeWords) {
    if (t.includes(word)) {
      return "Negative";
    }
  }

  // Positive check
  for (let word of positiveWords) {
    if (t.includes(word)) {
      return "Positive";
    }
  }

  return "Neutral";
}

// ✅ CREATE
app.post("/submit-feedback", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Feedback cannot be empty" });
    }

    const sentiment = analyzeSentiment(text);

    const saved = await Feedback.create({ text, sentiment });

    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ READ
app.get("/get-results", async (req, res) => {
  try {
    const data = await Feedback.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ ANALYZE ONLY
app.post("/analyze-sentiment", (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const sentiment = analyzeSentiment(text);

    res.json({ sentiment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ UPDATE
app.put("/update-feedback/:id", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Text cannot be empty" });
    }

    const sentiment = analyzeSentiment(text);

    const updated = await Feedback.findByIdAndUpdate(
      req.params.id,
      { text, sentiment },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE
app.delete("/delete-feedback/:id", async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: "Feedback deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔥 FIX OLD DATA
app.get("/fix-old-data", async (req, res) => {
  try {
    const allData = await Feedback.find();

    for (let item of allData) {
      const correctSentiment = analyzeSentiment(item.text);

      if (item.sentiment !== correctSentiment) {
        item.sentiment = correctSentiment;
        await item.save();
      }
    }

    res.send("Old data fixed successfully");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server Start
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});