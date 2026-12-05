import json
from pathlib import Path

from flask import Flask, jsonify, render_template

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"

TOPIC_FILES = {
    "dsa": "dsa.json",
    "python": "python.json",
    "ml": "ml.json",
    "history": "history.json",
}


@app.route("/")
def index():
    """Render the main quiz application page."""
    return render_template("index.html")


@app.route("/api/quiz/<topic>", methods=["GET"])
def get_quiz_by_topic(topic: str):
    """Return quiz questions for a valid topic or a 404 JSON error."""
    filename = TOPIC_FILES.get(topic)
    if filename is None:
        return jsonify({"error": f"Unknown topic: '{topic}'"}), 404

    file_path = DATA_DIR / filename
    if not file_path.is_file():
        return jsonify({"error": f"Quiz data not found for topic: '{topic}'"}), 404

    with file_path.open("r", encoding="utf-8") as f:
        questions = json.load(f)

    return jsonify(questions)


if __name__ == "__main__":
    app.run(debug=True)
