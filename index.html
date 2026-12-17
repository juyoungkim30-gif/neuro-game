const questions = [
  {
    question: "Which part of the brain is primarily responsible for balance and coordinating smooth movement?",
    options: ["Frontal lobe", "Cerebellum", "Occipital lobe", "Hippocampus"],
    answer: "Cerebellum",
    explanation: "The cerebellum sits at the back base of the brain and fine-tunes balance, posture, and coordination."
  },
  {
    question: "Which lobe is mainly responsible for processing visual information from your eyes?",
    options: ["Temporal lobe", "Parietal lobe", "Occipital lobe", "Frontal lobe"],
    answer: "Occipital lobe",
    explanation: "Located at the very back of the brain, the occipital lobe contains the primary visual cortex."
  },
  {
    question: "Which region helps you make decisions, plan ahead, and control impulses?",
    options: ["Frontal lobe", "Brainstem", "Occipital lobe", "Cerebellum"],
    answer: "Frontal lobe",
    explanation: "The frontal lobe (especially the prefrontal cortex) handles executive functions like planning and decision-making."
  },
  {
    question: "Which part connects the brain to the spinal cord and controls vital functions like breathing and heart rate?",
    options: ["Parietal lobe", "Brainstem", "Amygdala", "Temporal lobe"],
    answer: "Brainstem",
    explanation: "The brainstem regulates automatic survival functions like heartbeat, breathing, and blood pressure."
  },
  {
    question: "Which lobe plays a key role in processing hearing, language comprehension, and memory?",
    options: ["Temporal lobe", "Occipital lobe", "Cerebellum", "Frontal lobe"],
    answer: "Temporal lobe",
    explanation: "The temporal lobes sit near your ears and house auditory processing areas as well as key memory structures."
  }
];

let currentIndex = 0;
let xp = 0;
let streak = 0;
let correctCount = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const xpDisplay = document.getElementById("xp");
const streakDisplay = document.getElementById("streak");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  const current = questions[currentIndex];
  questionText.textContent = current.question;
  optionsContainer.innerHTML = "";
  feedbackBox.className = "feedback hidden";

  const progressPercent = (currentIndex / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  current.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.className = "option-btn";
    btn.addEventListener("click", () => checkAnswer(btn, option));
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, chosenOption) {
  const current = questions[currentIndex];
  const allButtons = optionsContainer.querySelectorAll(".option-btn");

  allButtons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === current.answer) {
      btn.classList.add("correct");
    }
  });

  if (chosenOption === current.answer) {
    xp += 10;
    streak += 1;
    correctCount += 1;
    feedbackBox.className = "feedback correct";
    feedbackText.textContent = `Correct! +10 XP. ${current.explanation}`;
  } else {
    selectedBtn.classList.add("wrong");
    streak = 0;
    feedbackBox.className = "feedback wrong";
    feedbackText.textContent = `Not quite — it's the ${current.answer}. ${current.explanation}`;
  }

  xpDisplay.textContent = `⚡ ${xp} XP`;
  streakDisplay.textContent = `🔥 ${streak}`;
}

nextBtn.addEventListener("click", () => {
  currentIndex += 1;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    progressBar.style.width = "100%";
    quizScreen.classList.add("hidden");
    feedbackBox.className = "feedback hidden";
    resultScreen.classList.remove("hidden");
    finalScore.textContent = `You got ${correctCount} out of ${questions.length} right and earned ${xp} XP!`;
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  xp = 0;
  streak = 0;
  correctCount = 0;
  xpDisplay.textContent = "⚡ 0 XP";
  streakDisplay.textContent = "🔥 0";
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
