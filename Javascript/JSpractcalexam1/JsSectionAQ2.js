const prompt = require("prompt-sync")();
let num = Number(prompt("Enter a number:"));

if (num > 0) {
    console.log("Positive Number");
}
else if (num < 0) {
    console.log("Negative Number");
}
else {
    console.log("Zero");
}

if (num != 0) {
    if (num % 2 == 0) {
        console.log("Even Number");
    }
    else {
        console.log("Odd Number");
    }
}

if (num % 3 == 0 && num % 5 == 0) {
    console.log("Divisible by 3 and 5");
}

let n = num;

if (n < 0) {
    n = -n;
}

if (n >= 10 && n <= 99) {
    console.log("Two Digit Number");
}
else if (n >= 100 && n <= 999) {
    console.log("Three Digit Number");
}
else {
    console.log("Other Number");
}