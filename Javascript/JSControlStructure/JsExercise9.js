//Exercise 9: Find the Largest of Three Numbers
const prompt = require("prompt-sync")();
let a = parseInt(prompt("Enter first number:"));
let b = parseInt(prompt("Enter second number:"));
let c = parseInt(prompt("Enter third number:"));

if (a > b && a > c) {
    console.log("The largest number is " + a);
}
else if (b > a && b > c) {
    console.log("The largest number is " + b);
}
else {
    console.log("The largest number is " + c);
}