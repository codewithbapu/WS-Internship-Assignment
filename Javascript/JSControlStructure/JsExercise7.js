//Exercise 7: Prime Number Checker
const prompt = require("prompt-sync")();
let num = parseInt(prompt("Enter a number:"));
let count = 0;

for (let i = 1; i <= num; i++) {
    if (num % i == 0) {
        count++;
    }
}

if (count == 2) {
    console.log(num + " is a prime number.");
}
else {
    console.log(num + " is not a prime number.");
}
