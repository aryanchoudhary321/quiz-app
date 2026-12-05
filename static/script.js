(() => {
  "use strict";

  const TOPIC_TITLES = {
    dsa: "Data Structures and Algorithms",
    python: "Python",
    ml: "Machine Learning",
    history: "Indian History",
  };

  const OPTION_LETTERS = ["A", "B", "C", "D"];

  // Views
  const homeView = document.getElementById("home-view");
  const quizView = document.getElementById("quiz-view");
  const resultView = document.getElementById("result-view");

  // Home elements
  const topicCards = document.querySelectorAll(".topic-card");

  // Quiz elements
  const quizSubjectTitle = document.getElementById("quiz-subject-title");
  const questionCounter = document.getElementById("question-counter");
  const progressTrack = document.querySelector(".progress-track");
  const progressFill = document.getElementById("progress-fill");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  // Result elements
  const resultSubjectLabel = document.getElementById("result-subject-label");
  const scoreValue = document.getElementById("score-value");
  const scorePercentage = document.getElementById("score-percentage");
  const correctCountEl = document.getElementById("correct-count");
  const incorrectCountEl = document.getElementById("incorrect-count");
  const reviewList = document.getElementById("review-list");
  const homeBtn = document.getElementById("home-btn");

  // Application state
  const state = {
    topic: "",
    questions: [],
    currentIndex: 0,
    selectedAnswers: [],
    isLoading: false,
  };

  function showView(activeView) {
    homeView.classList.add("hidden");
    quizView.classList.add("hidden");
    resultView.classList.add("hidden");
    activeView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetState() {
    state.topic = "";
    state.questions = [];
    state.currentIndex = 0;
    state.selectedAnswers = [];
    state.isLoading = false;

    optionsContainer.innerHTML = "";
    reviewList.innerHTML = "";
    progressFill.style.width = "0%";
    questionText.textContent = "";
    questionCounter.textContent = "Question 1 of 20";
  }

  async function startQuiz(topic) {
    if (!topic || state.isLoading) {
      return;
    }

    state.isLoading = true;
    try {
      const response = await fetch(`/api/quiz/${encodeURIComponent(topic)}`);
      if (!response.ok) {
        throw new Error(`Failed to load quiz for topic "${topic}" (HTTP ${response.status}).`);
      }

      const questions = await response.json();
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error("Quiz data is empty or invalid.");
      }

      state.topic = topic;
      state.questions = questions;
      state.currentIndex = 0;
      state.selectedAnswers = new Array(questions.length).fill(null);

      quizSubjectTitle.textContent = TOPIC_TITLES[topic] || topic.toUpperCase();
      showView(quizView);
      renderQuestion();
    } catch (error) {
      console.error(error);
      alert("Unable to load quiz questions right now. Please try again.");
    } finally {
      state.isLoading = false;
    }
  }

  function renderQuestion() {
    const total = state.questions.length;
    const idx = state.currentIndex;
    const currentQuestion = state.questions[idx];
    const selectedOption = state.selectedAnswers[idx];

    questionCounter.textContent = `Question ${idx + 1} of ${total}`;
    const progressPercent = ((idx + 1) / total) * 100;
    progressFill.style.width = `${progressPercent}%`;

    if (progressTrack) {
      progressTrack.setAttribute("aria-valuemax", String(total));
      progressTrack.setAttribute("aria-valuenow", String(idx + 1));
    }

    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach((optionText, optionIndex) => {
      const isSelected = selectedOption === optionText;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isSelected ? "option-btn selected" : "option-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));

      const prefix = document.createElement("span");
      prefix.className = "option-prefix";
      prefix.textContent = OPTION_LETTERS[optionIndex] || String(optionIndex + 1);

      const label = document.createElement("span");
      label.className = "option-text";
      label.textContent = optionText;

      btn.appendChild(prefix);
      btn.appendChild(label);

      btn.addEventListener("click", () => selectOption(optionText));
      optionsContainer.appendChild(btn);
    });

    prevBtn.disabled = idx === 0;
    nextBtn.disabled = selectedOption === null;
    nextBtn.textContent = idx === total - 1 ? "Submit Quiz" : "Next";
  }

  function selectOption(optionText) {
    state.selectedAnswers[state.currentIndex] = optionText;

    const optionButtons = optionsContainer.querySelectorAll(".option-btn");
    const currentOptions = state.questions[state.currentIndex].options;

    optionButtons.forEach((btn, idx) => {
      const isSelected = currentOptions[idx] === optionText;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });

    nextBtn.disabled = false;
  }

  function createAnswerRow(labelText, valueText, extraClasses) {
    const row = document.createElement("div");
    row.className = `review-answer-row ${extraClasses}`;

    const label = document.createElement("span");
    label.className = "review-answer-label";
    label.textContent = labelText;

    const value = document.createElement("span");
    value.textContent = valueText;

    row.appendChild(label);
    row.appendChild(value);
    return row;
  }

  function submitQuiz() {
    const total = state.questions.length;
    let correctCount = 0;

    reviewList.innerHTML = "";

    state.questions.forEach((q, idx) => {
      const userAnswer = state.selectedAnswers[idx];
      const isCorrect = userAnswer === q.answer;
      if (isCorrect) {
        correctCount += 1;
      }

      const statusClass = isCorrect ? "correct" : "incorrect";
      const statusLabel = isCorrect ? "Correct" : "Incorrect";

      const card = document.createElement("article");
      card.className = `review-card ${statusClass}`;

      const cardTop = document.createElement("div");
      cardTop.className = "review-card-top";

      const qNumber = document.createElement("span");
      qNumber.className = "review-q-number";
      qNumber.textContent = `Question ${idx + 1}`;

      const badge = document.createElement("span");
      badge.className = `review-badge ${statusClass}`;
      badge.textContent = statusLabel;

      cardTop.appendChild(qNumber);
      cardTop.appendChild(badge);

      const qTitle = document.createElement("h3");
      qTitle.className = "review-question";
      qTitle.textContent = q.question;

      const answersWrap = document.createElement("div");
      answersWrap.className = "review-answers";
      answersWrap.appendChild(
        createAnswerRow(
          "Your Answer:",
          userAnswer !== null ? userAnswer : "No answer selected",
          `user-choice ${statusClass}`
        )
      );
      answersWrap.appendChild(
        createAnswerRow("Correct Answer:", q.answer, "correct-choice")
      );

      const explanation = document.createElement("p");
      explanation.className = "review-explanation";
      explanation.textContent = q.explanation;

      card.appendChild(cardTop);
      card.appendChild(qTitle);
      card.appendChild(answersWrap);
      card.appendChild(explanation);

      reviewList.appendChild(card);
    });

    const incorrectCount = total - correctCount;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    resultSubjectLabel.textContent = `Subject: ${TOPIC_TITLES[state.topic] || state.topic}`;
    scoreValue.textContent = `${correctCount} / ${total}`;
    scorePercentage.textContent = `${percentage}%`;
    correctCountEl.textContent = String(correctCount);
    incorrectCountEl.textContent = String(incorrectCount);

    reviewList.scrollTop = 0;
    showView(resultView);
  }

  // Event listeners
  topicCards.forEach((card) => {
    const topic = card.dataset.topic;
    card.addEventListener("click", () => startQuiz(topic));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        startQuiz(topic);
      }
    });
  });

  prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (state.selectedAnswers[state.currentIndex] === null) {
      return;
    }

    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      submitQuiz();
    }
  });

  homeBtn.addEventListener("click", () => {
    resetState();
    showView(homeView);
  });
})();
