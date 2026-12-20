const questions = [
  {
    q: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1
  },
  {
    q: "What is the capital city of Japan?",
    options: ["Osaka", "Kyoto", "Tokyo", "Seoul"],
    answer: 2
  },
  {
    q: "How many colors are there in a rainbow?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    q: "Which gas do plants take in for photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    answer: 1
  },
  {
    q: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3
  },
  {
    q: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Monet"],
    answer: 2
  },
  {
    q: "Which is the largest mammal?",
    options: ["Elephant", "Blue whale", "Giraffe", "Polar bear"],
    answer: 1
  },
  {
    q: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: 1
  },
  {
    q: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "HyperTransfer Markup Logic",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    q: "Which is the national animal of India?",
    options: ["Lion", "Elephant", "Bengal tiger", "Peacock"],
    answer: 2
  }
];

const timePerQuestion = 30;
const totalTime = questions.length * timePerQuestion;

let current = 0;
let answers = [];
let totalLeft = 0;
let qLeft = 0;
let timer = null;

const startBox = document.getElementById("startBox");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

const factQuestions = document.getElementById("factQuestions");
const factPer = document.getElementById("factPer");
const factTotal = document.getElementById("factTotal");

const totalTimeText = document.getElementById("totalTime");
const fill = document.getElementById("fill");
const count = document.getElementById("count");
const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");

const ringBar = document.getElementById("ringBar");
const ringNum = document.getElementById("ringNum");

const startBtn = document.getElementById("startBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const againBtn = document.getElementById("againBtn");

const rightCount = document.getElementById("rightCount");
const wrongCount = document.getElementById("wrongCount");
const skippedCount = document.getElementById("skippedCount");
const timeUsed = document.getElementById("timeUsed");

const circleLength = 2 * Math.PI * 44;
ringBar.style.strokeDasharray = circleLength;

function addZero(number) {
  if (number < 10) {
    return "0" + number;
  }
  return "" + number;
}

function makeTimeText(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return addZero(minutes) + ":" + addZero(seconds);
}

function showStartPage() {
  factQuestions.textContent = questions.length;
  factPer.textContent = timePerQuestion + "s";
  factTotal.textContent = makeTimeText(totalTime);

  startBox.hidden = false;
  quizBox.hidden = true;
  resultBox.hidden = true;
}

function showQuestionText() {
  questionText.textContent = questions[current].q;
  count.textContent = "Question " + (current + 1) + " of " + questions.length;
}

function updateProgressBar() {
  const percent = ((current + 1) / questions.length) * 100;
  fill.style.width = percent + "%";
}

function makeOptions() {
  optionsBox.innerHTML = "";

  const allOptions = questions[current].options;

  for (let i = 0; i < allOptions.length; i++) {
    const button = document.createElement("button");
    button.textContent = allOptions[i];
    button.className = "opt";

    if (answers[current] === i) {
      button.className = "opt selected";
    }

    button.onclick = function () {
      chooseOption(i);
    };

    optionsBox.appendChild(button);
  }
}

function updateButtons() {
  if (current === 0) {
    prevBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
  }

  if (current === questions.length - 1) {
    nextBtn.hidden = true;
    submitBtn.hidden = false;
  } else {
    nextBtn.hidden = false;
    submitBtn.hidden = true;
  }
}

function updateTotalTimer() {
  totalTimeText.textContent = makeTimeText(totalLeft);
}

function updateRing() {
  ringNum.textContent = qLeft;

  const usedFraction = 1 - qLeft / timePerQuestion;
  ringBar.style.strokeDashoffset = circleLength * usedFraction;

  if (qLeft <= 5) {
    ringBar.setAttribute("class", "bar danger");
  } else {
    ringBar.setAttribute("class", "bar");
  }
}

function goToQuestion(number) {
  current = number;
  qLeft = timePerQuestion;

  showQuestionText();
  updateProgressBar();
  makeOptions();
  updateButtons();
  updateRing();
}

function chooseOption(number) {
  answers[current] = number;
  makeOptions();
}

function goNext() {
  if (current < questions.length - 1) {
    goToQuestion(current + 1);
  }
}

function goPrevious() {
  if (current > 0) {
    goToQuestion(current - 1);
  }
}

function tick() {
  totalLeft = totalLeft - 1;
  qLeft = qLeft - 1;

  updateTotalTimer();
  updateRing();

  if (totalLeft <= 0) {
    submitQuiz();
    return;
  }

  if (qLeft <= 0) {
    if (current < questions.length - 1) {
      goToQuestion(current + 1);
    } else {
      submitQuiz();
    }
  }
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(tick, 1000);
}

function submitQuiz() {
  clearInterval(timer);

  let right = 0;
  let wrong = 0;
  let skipped = 0;

  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === null) {
      skipped = skipped + 1;
    } else if (answers[i] === questions[i].answer) {
      right = right + 1;
    } else {
      wrong = wrong + 1;
    }
  }

  const secondsUsed = totalTime - totalLeft;

  rightCount.textContent = right;
  wrongCount.textContent = wrong;
  skippedCount.textContent = skipped;
  timeUsed.textContent = makeTimeText(secondsUsed);

  startBox.hidden = true;
  quizBox.hidden = true;
  resultBox.hidden = false;
}

function startQuiz() {
  answers = [];
  for (let i = 0; i < questions.length; i++) {
    answers.push(null);
  }

  totalLeft = totalTime;
  qLeft = timePerQuestion;
  updateTotalTimer();

  startBox.hidden = true;
  resultBox.hidden = true;
  quizBox.hidden = false;

  goToQuestion(0);
  startTimer();
}

startBtn.onclick = startQuiz;
nextBtn.onclick = goNext;
prevBtn.onclick = goPrevious;
submitBtn.onclick = submitQuiz;
resetBtn.onclick = startQuiz;
againBtn.onclick = startQuiz;

showStartPage();