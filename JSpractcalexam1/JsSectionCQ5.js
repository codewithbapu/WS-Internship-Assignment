const prompt = require("prompt-sync")();
let username = prompt("Enter username:");

let valid = true;

if (username.length < 5) {
    valid = false;
    console.log("Username must contain at least 5 characters");
}

let first = username[0];
let last = username[username.length - 1];

if (!((first >= 'a' && first <= 'z') ||
      (first >= 'A' && first <= 'Z'))) 
{
    valid = false;
    console.log("Username must start with an alphabet");
}

let hasNumber = false;

for (let i = 0; i < username.length; i++) {

    if (username[i] == ' ') {
        valid = false;
        console.log("Spaces are not allowed");
        break;
    }

    if (username[i] >= '0' && username[i] <= '9') {
        hasNumber = true;
    }
}

if (hasNumber == false) {
    valid = false;
    console.log("Username must contain at least one number");
}

if (last >= '0' && last <= '9') {
    valid = false;
    console.log("Username must not end with a number");
}

if (valid == true) {
    console.log("Valid Username");
}
else {
    console.log("Invalid Username");
}