// 1. The Rialo Quiz Data (Pulled from your links)
const questions = [
    {
        question: "How does Rialo make smart contracts run automatically without needing outside bots?",
        answers: [
            { text: "Manual Clicking", correct: false },
            { text: "Reactive Transactions", correct: true },
            { text: "Proof of Work", correct: false }
        ],
        explanation: "Correct! Reactive Transactions allow native automation on Rialo."
    },
    {
        question: "Rialo prevents users from paying 'fees on top of fees' across layers. What is this economic problem called?",
        answers: [
            { text: "Double Marginalization", correct: true },
            { text: "Gas Spiking", correct: false },
            { text: "Token Inflation", correct: false }
        ],
        explanation: "Double Marginalization is when fragmented layers stack fees. Rialo fixes this!"
    },
    {
        question: "When Rialo integrates systems so they create more value together than apart, what is it called?",
        answers: [
            { text: "Supermodularity", correct: true },
            { text: "Hyper-staking", correct: false },
            { text: "Isolation", correct: false }
        ],
        explanation: "Supermodularity! It's the economics of integration, meaning 1 + 1 = 3."
    },
    {
        question: "How does Rialo handle privacy for real-world blockchain adoption?",
        answers: [
            { text: "It uses public-only ledgers", correct: false },
            { text: "Native Privacy (built-in from the start)", correct: true },
            { text: "Third-party browser extensions", correct: false }
        ],
        explanation: "Rialo builds Native Privacy directly into the system for real-world use."
    },
    {
        question: "Rialo makes it simple and safe to build an economy for whom?",
        answers: [
            { text: "Only Bitcoin Whales", correct: false },
            { text: "Web2 Bankers", correct: false },
            { text: "AI Agents", correct: true }
        ],
        explanation: "Rialo is paving the way for the Agent Economy, making it safe for AI to transact."
    },
    {
        question: "Instead of just paying gas, how can providers secure the network on Rialo?",
        answers: [
            { text: "Stake for Service", correct: true },
            { text: "Mining with graphics cards", correct: false },
            { text: "Selling NFTs", correct: false }
        ],
        explanation: "Stake for Service aligns incentives by requiring a stake to provide network work."
    },
    {
        question: "What real-world use case does Rialo secure by fixing data manipulation?",
        answers: [
            { text: "Meme coin trading", correct: false },
            { text: "Prediction Markets", correct: true },
            { text: "Video game streaming", correct: false }
        ],
        explanation: "Rialo secures Prediction Markets by ensuring data consistency and fairness."
    }
];

// 2. Grab HTML Elements
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const explanationBox = document.getElementById("explanation-box");
const explanationText = document.getElementById("explanation-text");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const finalScoreText = document.getElementById("final-score-text");
const restartBtn = document.getElementById("restart-btn");

// 3. Game Variables
let currentQuestionIndex = 0;
let score = 0;

// 4. Start Game Function
function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.innerText = score;
    quizContainer.classList.remove("hidden");
    resultContainer.classList.add("hidden");
    showQuestion();
}

// 5. Show Question Function
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionText.innerText = `Q${currentQuestionIndex + 1}: ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("answer-btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

// 6. Reset between questions
function resetState() {
    explanationBox.classList.add("hidden");
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// 7. Handle Clicking an Answer
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    // Add colors to buttons
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
        scoreDisplay.innerText = score;
    } else {
        selectedBtn.classList.add("wrong");
    }

    // Disable all buttons so they can't click twice
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    // Show the explanation
    explanationText.innerText = questions[currentQuestionIndex].explanation;
    explanationBox.classList.remove("hidden");
}

// 8. Handle Next Button
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

// 9. Show Final Results
function showResults() {
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    finalScoreText.innerText = `You scored ${score} out of ${questions.length}!`;
    
    if(score === questions.length) {
        finalScoreText.innerText += " You are a true Rialo Master! 🏆";
    } else {
        finalScoreText.innerText += " Read the Rialo blog to learn more! 📚";
    }
}

// 10. Restart Game
restartBtn.addEventListener("click", startGame);

// Start the game when the page loads
startGame();