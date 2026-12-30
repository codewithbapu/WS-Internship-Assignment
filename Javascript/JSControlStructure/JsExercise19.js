//Exercise 19: Armstrong Number Checker
const prompt = require("prompt-sync")();
let num = parseInt(prompt("Enter a number:"));

let temp = num;
let sum = 0;

let digits = num.toString().length;

while (temp > 0) {
    let rem = temp % 10;
    sum = sum + rem ** digits;
    temp = Math.floor(temp / 10);
}

if (sum == num) {
    console.log(num + " is an Armstrong number.");
}
else {
    console.log(num + " is not an Armstrong number.");
}