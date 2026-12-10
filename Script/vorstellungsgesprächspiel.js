const questions = [
  {
    question: "Warum interessieren Sie sich für diese Stelle?",
    answers: [
      "A. Ich interessiere mich an Technik.",
      "B. Ich interessiere mich für Technik.",
      "C. Ich interessiere mich über Technik.",
    ],
  },
  {
    question: "Wovon träumen Sie beruflich?",
    answers: [
      "A. Ich träume daran, ein eigenes Unternehmen zu haben.",
      "B. Ich träume davon, ein eigenes Unternehmen zu haben.",
      "C. Ich träume darüber, ein eigenes Unternehmen zu haben.",
    ],
  },
  {
    question: "Worum haben Sie sich bei Ihrer letzten Arbeit gekümmert?",
    answers: [
      "A. Ich habe mich um die Kunden gekümmert.",
      "B. Ich habe mich für die Kunden gekümmert.",
      "C. Ich habe mich mit die Kunden gekümmert.",
    ],
  },
  {
    question: "Wie bereiten Sie sich auf wichtige Besprechungen vor?",
    answers: [
      "A. Ich bereite mich an wichtige Besprechungen vor.",
      "B. Ich bereite mich auf wichtige Besprechungen vor.",
      "C. Ich bereite mich über wichtige Besprechungen vor.",
    ],
  },
  {
    question: "Wie wäre Ihr perfekter Arbeitsplatz?",
    answers: [
      "A. Ich hätte gerne ein eigenes Büro.",
      "B. Ich wäre gerne ein eigenes Büro.",
      "C. Ich würde gerne ein eigenes Büro.",
    ],
  },
  {
    question: "Wären Sie bereit, Überstunden zu machen?",
    answers: ["A. Ja, ich hätte bereit.", "B. Ja, ich würde bereit.", "C. Ja, ich wäre bereit."],
  },
  {
    question: "Was würden Sie tun, wenn Sie Probleme mit einem Kollegen hätten?",
    answers: [
      "A. Ich würde mit ihm darüber sprechen.",
      "B. Ich würde mit ihm darauf sprechen.",
      "C. Ich würde mit ihm dafür sprechen.",
    ],
  },
  {
    question: "Würden Sie an einer Weiterbildung teilnehmen?",
    answers: [
      "A. Ja, ich würde gerne auf einer Weiterbildung teilnehmen.",
      "B. Ja, ich würde gerne an einer Weiterbildung teilnehmen.",
      "C. Ja, ich würde gerne für eine Weiterbildung teilnehmen.",
    ],
  },
  {
    question: "Womit haben Sie Erfahrung?",
    answers: [
      "A. Ich habe Erfahrung daran, mit Kunden zu arbeiten.",
      "B. Ich habe Erfahrung dafür, mit Kunden zu arbeiten.",
      "C. Ich habe Erfahrung damit, mit Kunden zu arbeiten.",
    ],
  },
  {
    question: "Was würden Sie tun, wenn Sie eine Aufgabe nicht verstehen würden?",
    answers: [
      "A. Ich würde meine Kollegen um Hilfe bitten.",
      "B. Ich würde meine Kollegen für Hilfe bitten.",
      "C. Ich würde meine Kollegen über Hilfe bitten.",
    ],
  },
];
const questionElement = document.querySelector(".question");
const answersContainer = document.querySelector(".answers-container");
const interviewerSpeech = document.querySelector(".the-interviewer-speech");
const interviewVictory = document.querySelector(".interview-victory");
const interviewGame = document.querySelector(".vorstellungsgesprächspiel");
const questionCounter = document.querySelector(".question-counter");
const progressFill = document.querySelector(".progress-fill");

let currentQuestion = 0;
let isChangingQuestion = false;

const correctAnswers = ["B", "B", "A", "B", "A", "C", "A", "B", "C", "A"];

function showQuestion() {
  const question = questions[currentQuestion];
  questionCounter.textContent = `Frage ${currentQuestion + 1} von ${questions.length}`;

  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;

  questionElement.textContent = question.question;

  answersContainer.innerHTML = "";

  question.answers.forEach((answer) => {
    answersContainer.innerHTML += `
      <div class="answer">
        <span class="answer-letter">${answer[0]}</span>
        ${answer.slice(3)}
      </div>
    `;
  });
  const answerElements = answersContainer.querySelectorAll(".answer");

  answerElements.forEach((answerElement, index) => {
    answerElement.addEventListener("click", () => {
      checkAnswer(question.answers[index][0], answerElement);
    });
  });
}
function checkAnswer(answer, answerElement) {
  if (isChangingQuestion) {
    return;
  }

  if (answer === correctAnswers[currentQuestion]) {
    answerElement.classList.add("correct");
    interviewerSpeech.textContent = "Ausgezeichnet!";

    isChangingQuestion = true;
    progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    setTimeout(() => {
      currentQuestion++;

      if (currentQuestion < questions.length) {
        interviewerSpeech.textContent = "";
        showQuestion();
      } else {
        interviewGame.style.display = "none";
        interviewVictory.style.display = "flex";
      }

      isChangingQuestion = false;
    }, 1000);
  } else {
    answerElement.classList.add("incorrect");
    interviewerSpeech.textContent = "Versuch es noch einmal!";
  }
}

showQuestion();
