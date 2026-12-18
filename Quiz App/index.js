
// Quiz Questions
const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["Python", "HTML", "Java", "SQL"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["CSS", "Python", "C", "SQL"],
        answer: "CSS"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["print", "define", "let", "input"],
        answer: "let"
    },
    {
        question: "Which database language is used to retrieve data?",
        options: ["HTML", "CSS", "SQL", "JavaScript"],
        answer: "SQL"
    },
    {
        question: "Which Python keyword is used to define a function?",
        options: ["function", "def", "create", "fun"],
        answer: "def"
    }
];

// Get HTML Elements
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");

// Quiz Variables
let currentQuestion = 0;
let score = 0;
let answered = false;

// Display Question
function showQuestion() {

    answered = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent = current.question;

    optionsContainer.innerHTML = "";

    nextBtn.disabled = true;

    current.options.forEach(function (option) {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.addEventListener("click", function () {
            checkAnswer(button, option);
        });

        optionsContainer.appendChild(button);

    });
}

// Check Answer
function checkAnswer(selectedButton, selectedAnswer) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;

    const allOptions = optionsContainer.querySelectorAll(".option");

    allOptions.forEach(function (button) {

        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }

    });

    if (selectedAnswer === correctAnswer) {

        score++;

        selectedButton.classList.add("correct");

    } else {

        selectedButton.classList.add("wrong");

    }

    scoreElement.textContent = `Score: ${score}`;

    nextBtn.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "Show Results";
    }
}

// Next Question
nextBtn.addEventListener("click", function () {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});

// Show Final Result
function showResult() {

    quizBox.style.display = "none";

    resultBox.style.display = "block";

    finalScore.textContent =
        `${score} / ${questions.length}`;

    if (score === questions.length) {

        resultMessage.textContent = "Excellent! Perfect score!";

    } else if (score >= 3) {

        resultMessage.textContent = "Great job! Keep learning!";

    } else {

        resultMessage.textContent = "Keep practicing. You can do better!";

    }

}

// Restart Quiz
restartBtn.addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;

    nextBtn.textContent = "Next Question";

    resultBox.style.display = "none";
    quizBox.style.display = "block";

    showQuestion();

});

// Start Quiz
showQuestion();
