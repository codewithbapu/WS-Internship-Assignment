//Exercise 20: Number Pyramid
const prompt = require("prompt-sync")();
let rows = 5;

for (let i = 1; i <= rows; i++) {

    let line = "";

    for (let j = 1; j <= rows - i; j++) {
        line = line + " ";
    }

    for (let j = 1; j <= i; j++) {
        line = line + j;
    }

    for (let j = i - 1; j >= 1; j--) {
        line = line + j;
    }

    console.log(line);
}