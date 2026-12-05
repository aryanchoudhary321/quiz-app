# Topic Quiz Studio — Python Flask Topic Quiz Application

A clean, responsive single-page web application built with **Python Flask** and **Vanilla JavaScript** for taking topic-based multiple-choice quizzes. Users can choose from four subjects—**Data Structures and Algorithms**, **Python**, **Machine Learning**, and **Indian History**—each containing **20 easy-to-medium questions**, and conclude with a detailed score summary and answer-review dashboard.

---

## Key Features

- **Topic Selection Home Screen**: Responsive 2×2 grid of clickable subject cards (`dsa`, `python`, `ml`, and `history`) supporting both mouse and keyboard (`Enter` / `Space`) activation.
- **Real-Time Progress Tracking**: Displays a live question counter (`Question 1 of 20`) paired with a smoothly animated progress bar.
- **Stateful Question Navigation**: Tracks selected answers in memory across all 20 questions so users can move freely with **Previous** and **Next**, prevents advancing until an option is selected, and switches **Next** to **Submit Quiz** on question 20.
- **Detailed Answer-Review Dashboard**: Calculates total score, percentage, and correct/incorrect counts, then renders all 20 questions in a scrollable `#review-list` with green/red left borders and status badges (`Correct` / `Incorrect`), the user's selected answer, the correct answer, and a concise explanation.
- **Instant Subject Switching**: **Choose Another Subject** resets quiz state and returns cleanly to the home view without reloading the page.

---

## Tech Stack

- **Backend**: Python, Flask
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: JSON (`data/*.json`)

---

## Project Directory Structure

```text
python-topic-quiz-app/
├── .gitignore
├── README.md
├── app.py
├── data/
│   ├── dsa.json
│   ├── history.json
│   ├── ml.json
│   └── python.json
├── static/
│   ├── script.js
│   └── style.css
└── templates/
    └── index.html
```

---

## Installation & Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/aryanchoudhary321/quiz-app.git
   cd quiz-app
   ```

2. **(Optional) Create and activate a virtual environment**

   ```bash
   # Windows (PowerShell)
   python -m venv venv
   .\venv\Scripts\Activate.ps1

   # macOS / Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install Flask**

   ```bash
   pip install flask
   ```

4. **Run the application**

   ```bash
   python app.py
   ```

5. **Open in your browser**

   Visit [http://127.0.0.1:5000](http://127.0.0.1:5000) to start taking quizzes.

---

## API Endpoints

| Method | Endpoint | Description | Responses |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Serves the single-page quiz UI (`templates/index.html`). | `200 OK` — HTML page |
| `GET` | `/api/quiz/<topic>` | Loads and returns the 20-question JSON array for `<topic>`. Valid values: `dsa`, `python`, `ml`, `history`. | `200 OK` — JSON array of question objects<br>`404 Not Found` — `{"error": "Unknown topic: '<topic>'"}` (or missing data file error) |
