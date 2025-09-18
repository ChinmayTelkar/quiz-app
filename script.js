document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const nextButton = document.getElementById("next-btn");
  const resultContainer = document.getElementById("result-container");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const scoreDisplay = document.getElementById("score");

  let currentQuestionIndex = 0;
  let score = 1;
  startButton.addEventListener("click", startQuiz);
  function startQuiz() {
    startButton.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();
  }
  function showQuestion() {
    nextButton.classList.add("hidden");
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = ""; // clear previous choices
    questions[currentQuestionIndex].choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(choice));
      choicesList.appendChild(li);
    });
  }
  function selectAnswer(choice) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    nextButton.classList.remove("hidden");
  }
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });
  restartButton.addEventListener("click", () => {
    resultContainer.classList.add("hidden");
    currentQuestionIndex = 0;
    score = 1;
    startQuiz();
  });
  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
  }

  const questions = [
    {
      question: "In which Year RCB Won their IPL Trophy 🏆",
      choices: ["IPL 2015", "IPL 2025", "IPL 2013", "IPL 2018"],
      answer: "IPL 2025",
    },
    {
      question:
        "Which is the first Kannada Film that crossed 1000 crores in Box-Office",
      choices: ["Kantara", "Vikrant Rona", "KGF", "kaatera"],
      answer: "KGF",
    },
    {
      question: "Krishna Preached Bhagavad Gita to : ________",
      choices: ["Arjuna", "DronaCharya", "Bheeshma", "Karna"],
      answer: "Arjuna",
    },
    {
      question: "Which is the next Avatar of Vishnu",
      choices: ["NaraSimha", "Varaha", "Rama", "kalki"],
      answer: "Kalki",
    },
  ];
});
