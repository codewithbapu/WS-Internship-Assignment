const prompt = require("prompt-sync")();
let balance = 10000;
let choice;
let amount;

do {
    console.log("1. Check Balance");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. Exit");

    choice = Number(prompt("Enter your choice:"));

    switch (choice) {

        case 1:
            console.log("Your Balance is:", balance);
            break;

        case 2:
            amount = Number(prompt("Enter deposit amount:"));

            if (amount > 0) {
                balance = balance + amount;
                console.log("Money Deposited Successfully");
                console.log("New Balance:", balance);
            }
            else {
                console.log("Enter valid amount");
            }
            break;

        case 3:
            amount = Number(prompt("Enter withdrawal amount:"));

            if (amount <= 0) {
                console.log("Enter valid amount");
            }
            else if (amount > 1000) {
                console.log("Maximum withdrawal is 1000");
            }
            else if (amount > balance) {
                console.log("Insufficient Balance");
            }
            else {
                balance = balance - amount;
                console.log("Withdrawal Successful");
                console.log("Remaining Balance:", balance);
            }
            break;

        case 4:
            console.log("Thank You!");
            break;

        default:
            console.log("Invalid Choice");
    }

} while (choice != 4);