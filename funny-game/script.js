
const questions = [
    {
        question: "Why did the banana go to the doctor?",
        options: ["It was not peeling well", "It was hungry", "It lost its shoes", "It was sleepy"],
        answer: 0
    },
    {
        question: "What do you call a sleeping computer?",
        options: ["Lazy laptop", "Nap-top", "Dream machine", "Sleepy mouse"],
        answer: 1
    },
    {
        question: "Why did the student eat his homework?",
        options: ["He was hungry", "It was a piece of cake", "He lost his lunch", "He loves books"],
        answer: 1
    },
    {
        question: "What has hands but cannot clap?",
        options: ["A robot", "A clock", "A monkey", "A doll"],
        answer: 1
    },
    {
        question: "Why was the math book sad?",
        options: ["It was torn", "It had too many problems", "It failed school", "It was sleeping"],
        answer: 1
    },
    {
        question: "What do you call cheese that isn't yours?",
        options: ["Nacho cheese", "Funny cheese", "Lost cheese", "Blue cheese"],
        answer: 0
    },
    {
        question: "Why did the computer go to the doctor?",
        options: ["It was tired", "It had a virus", "It was hungry", "It needed glasses"],
        answer: 1
    },
    {
        question: "What room has no doors or windows?",
        options: ["Bedroom", "Classroom", "Mushroom", "Bathroom"],
        answer: 2
    },
    {
        question: "Why can't your nose be 12 inches long?",
        options: ["It would be funny", "Because then it would be a foot", "It would be heavy", "It would touch the floor"],
        answer: 1
    },
    {
        question: "What do you call a bear with no teeth?",
        options: ["A scary bear", "A gummy bear", "A sleepy bear", "A tiny bear"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function startGame() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question-number").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").innerText = q.question;
    document.getElementById("feedback").innerText = "";
    document.getElementById("next-btn").classList.add("hidden");

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.innerText = option;
        button.className = "option-btn";
        button.onclick = () => checkAnswer(index, button);

        optionsDiv.appendChild(button);
    });
}

function checkAnswer(selected, button) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach(btn => btn.disabled = true);

    if (selected === correct) {
        score++;
        document.getElementById("feedback").innerText =
            "🎉 Correct! You're super funny!";
    } else {
        document.getElementById("feedback").innerText =
            "😂 Oops! Correct answer: " +
            questions[currentQuestion].options[correct];
    }

    document.getElementById("next-btn").classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("final-score").innerText =
        `Your score: ${score} / ${questions.length}`;

    let message;

    if (score === 10) {
        message = "🏆 Comedy Champion! Perfect score!";
    } else if (score >= 7) {
        message = "🤣 Amazing! You have a great sense of humour!";
    } else if (score >= 4) {
        message = "😄 Good job! Keep laughing and learning!";
    } else {
        message = "😂 Keep practising! You're still awesome!";
    }

    document.getElementById("result-message").innerText = message;
}
