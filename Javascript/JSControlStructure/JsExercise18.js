//Exercise 18: Fibonacci Sequence
const prompt = require("prompt-sync")();
let n = parseInt(prompt("How many terms?"));

let a = 0;
let b = 1;

let result = "";

for (let i = 1; i <= n; i++) {
    result = result + a + " ";

    let c = a + b;
    a = b;
    b = c;
}

console.log("Fibonacci sequence: " + result);