//Exercise 3: Number Guessing Game
const prompt = require("prompt-sync")();
let randomNumber = Math.floor(Math.random() * 10) + 1;
let guess;

do {
    guess = parseInt(prompt("Guess the number:"));

    if (guess < randomNumber) {
        console.log("Too low! Try again.");
    }
    else if (guess > randomNumber) {
        console.log("Too high! Try again.");
    }

} while (guess != randomNumber);

console.log("Correct! You guessed the number.");