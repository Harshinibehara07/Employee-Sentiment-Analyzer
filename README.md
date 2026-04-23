# 💼 Employee Sentiment Analyzer

## 📌 Overview

The Employee Sentiment Analyzer is a full-stack web application that analyzes employee feedback and classifies it into **Positive, Negative, or Neutral** sentiments.

It helps organizations quickly understand employee opinions without manual effort.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Chart.js (Pie Chart)
* jsPDF (PDF Export)

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd Employee-Sentiment-Analyzer
```

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
node server.js
```

Backend runs at:

```
http://localhost:5000
```

---

### 3️⃣ Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## 🧠 Approach

The application uses a **keyword-based sentiment analysis approach**.

* The input text is converted to lowercase
* The system checks for **negation cases** like “not bad”
* Then it checks for **negative keywords**
* Then it checks for **positive keywords**
* If no match is found, the sentiment is classified as **Neutral**

The processed feedback along with its sentiment is stored in MongoDB and displayed in a dashboard with summary and visualization.

---

## 🎯 Features

* Submit employee feedback
* Automatic sentiment classification
* Dashboard with sentiment summary
* Pie chart visualization
* Filter feedback by sentiment
* Edit and delete feedback
* Export results (CSV & PDF)

---

## 👤 Author

**Behara Sai Harshini**
