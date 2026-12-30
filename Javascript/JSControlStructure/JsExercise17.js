//Exercise 17: Find Divisors of a Number
const prompt = require("prompt-sync")();
let num = parseInt(prompt("Enter a number:"));

console.log("Divisors of " + num + ":");

for (let i = 1; i <= num; i++) {
    if (num % i == 0) {
        console.log(i);
    }
}