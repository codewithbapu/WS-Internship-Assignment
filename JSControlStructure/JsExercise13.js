//Exercise 13: Sum of Odd and Even Numbers
const prompt = require("prompt-sync")();
let evenSum = 0;
let oddSum = 0;

for (let i = 1; i <= 100; i++) {

    if (i % 2 == 0) {
        evenSum = evenSum + i;
    }
    else {
        oddSum = oddSum + i;
    }

}

console.log("Sum of even numbers: " + evenSum);
console.log("Sum of odd numbers: " + oddSum);