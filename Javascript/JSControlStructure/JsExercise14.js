//Exercise 14: Factorial Using while Loop
const prompt = require("prompt-sync")();
let num = parseInt(prompt("Enter a number:"));
let fact = 1;
let i = num;

while (i > 0) {
    fact = fact * i;
    i--;
}

console.log("Factorial of " + num + ": " + fact);

while (num > 1) {
    console.log(num);
    num--;
}