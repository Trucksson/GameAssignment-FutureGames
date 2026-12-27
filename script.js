const words = [
    "javascript",
    "computer",
    "keyboard",
    "internet",
    "programming",
    "website"
];

const wordDisplay = document.getElementById("wordDisplay");
const attemptsDisplay = document.getElementById("attempts");
const alphabet = document.getElementById("alphabet");
const message = document.getElementById("message");
const restartButton = document.getElementById("restartButton");

let selectedWord;
let guessedLetters;
let remainingAttempts;
let gameOver;

function startGame() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = [];
    remainingAttempts = 6;
    gameOver = false;

    message.textContent = "Guess a letter to begin!";
    createAlphabet();
    updateDisplay();
}

function createAlphabet() {
    alphabet.innerHTML = "";

    for (let letterCode = 97; letterCode <= 122; letterCode++) {
        const letter = String.fromCharCode(letterCode);
        const button = document.createElement("button");

        button.textContent = letter;
        button.addEventListener("click", () => guessLetter(letter, button));

        alphabet.appendChild(button);
    }
}

function updateDisplay() {
    const displayedWord = selectedWord
        .split("")
        .map(letter => guessedLetters.includes(letter) ? letter : "_")
        .join(" ");

    wordDisplay.textContent = displayedWord;
    attemptsDisplay.textContent =
        `Remaining attempts: ${remainingAttempts}`;
}

function guessLetter(letter, button) {
    if (gameOver) return;

    button.disabled = true;

    if (selectedWord.includes(letter)) {
        guessedLetters.push(letter);
        message.textContent = "Correct guess!";
    } else {
        remainingAttempts--;
        message.textContent = "Incorrect guess!";
    }

    updateDisplay();
    checkGameStatus();
}

function checkGameStatus() {
    const wordCompleted = selectedWord
        .split("")
        .every(letter => guessedLetters.includes(letter));

    if (wordCompleted) {
        message.textContent = `You won! The word was "${selectedWord}".`;
        gameOver = true;
    } else if (remainingAttempts === 0) {
        wordDisplay.textContent = selectedWord.split("").join(" ");
        message.textContent = `Game over! The word was "${selectedWord}".`;
        gameOver = true;
    }
}

restartButton.addEventListener("click", startGame);

startGame();
