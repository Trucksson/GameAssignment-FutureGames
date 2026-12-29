const words = [
    "rat",
    "mouse",
    "rodent",
    "cheese",
    "mousetrap",
    "chinchilla"
];

const wordDisplay = document.getElementById("wordDisplay");
const attemptsDisplay = document.getElementById("attempts");
const alphabet = document.getElementById("alphabet");
const message = document.getElementById("message");
const restartButton = document.getElementById("restartButton");
const lossImage = document.getElementById("lossImage");
const winImage = document.getElementById("winImage");

let selectedWord;
let guessedLetters;
let incorrectGuesses;
let gameFinished;

function startGame() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = [];
    incorrectGuesses = 0;
    gameFinished = false;

    lossImage.hidden = true;
    winImage.hidden = true;

    message.textContent = "Guess a letter to begin!";

    createLetterButtons();
    updateDisplay();
}

function createLetterButtons() {
    alphabet.innerHTML = "";

    for (let number = 97; number <= 122; number++) {
        const letter = String.fromCharCode(number);
        const button = document.createElement("button");

        button.textContent = letter;

        button.addEventListener("click", function () {
            guessLetter(letter, button);
        });

        alphabet.appendChild(button);
    }
}

function updateDisplay() {
    const displayedWord = selectedWord
        .split("")
        .map(function (letter) {
            if (guessedLetters.includes(letter)) {
                return letter;
            }

            return "_";
        })
        .join(" ");

    wordDisplay.textContent = displayedWord;
    attemptsDisplay.textContent =
        `Incorrect guesses: ${incorrectGuesses} of 6`;
}

function guessLetter(letter, button) {
    if (gameFinished) {
        return;
    }

    button.disabled = true;

    if (selectedWord.includes(letter)) {
        guessedLetters.push(letter);
        message.textContent = "Correct guess!";
    } else {
        incorrectGuesses++;
        message.textContent = "Incorrect guess!";
    }

    updateDisplay();
    checkGameResult();
}

function checkGameResult() {
    const playerWon = selectedWord
        .split("")
        .every(function (letter) {
            return guessedLetters.includes(letter);
        });

    if (playerWon) {
        message.textContent =
            `You won! The word was "${selectedWord}".`;

        winImage.hidden = false;
        gameFinished = true;
        disableLetterButtons();

    } else if (incorrectGuesses === 6) {
        wordDisplay.textContent = selectedWord.split("").join(" ");

        message.textContent =
            `You lost! The word was "${selectedWord}".`;

        lossImage.hidden = false;
        gameFinished = true;
        disableLetterButtons();
    }
}

function disableLetterButtons() {
    const letterButtons = alphabet.querySelectorAll("button");

    letterButtons.forEach(function (button) {
        button.disabled = true;
    });
}

restartButton.addEventListener("click", startGame);

startGame();
