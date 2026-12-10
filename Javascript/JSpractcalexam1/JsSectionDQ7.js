const prompt = require("prompt-sync")();
let customer = prompt("Enter customer name:");

let products = Number(prompt("Enter number of products:"));

let total = 0;

for (let i = 1; i <= products; i++) {

    let name = prompt("Enter product name:");

    let price = Number(prompt("Enter product price:"));

    let quantity = Number(prompt("Enter quantity:"));

    let amount = price * quantity;

    total = total + amount;

    console.log("Product:", name);
    console.log("Amount:", amount);
}

let discount = 0;

if (total >= 10000) {
    discount = total * 15 / 100;
}
else if (total >= 5000) {
    discount = total * 10 / 100;
}
else if (total >= 1000) {
    discount = total * 5 / 100;
}
else {
    discount = 0;
}

let finalAmount = total - discount;

console.log("Customer Name:", customer);
console.log("Total Bill:", total);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);