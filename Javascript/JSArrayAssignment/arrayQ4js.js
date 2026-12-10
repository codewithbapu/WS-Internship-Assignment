
let numbers = [];

function addNumber() {
    let n = document.getElementById("number").value;

    if (n == "") {
        alert("Please enter a number");
        return;
    }

    numbers.push(Number(n));

    document.getElementById("original").innerHTML = numbers.join(", ");
    document.getElementById("number").value = "";
}

function showEven() {
    let even = numbers.filter(function(n) {
        return n % 2 == 0;
    });

    document.getElementById("evenResult").innerHTML = even.join(", ");
}

function showOdd() {
    let odd = numbers.filter(function(n) {
        return n % 2 != 0;
    });

    document.getElementById("oddResult").innerHTML = odd.join(", ");
}

function clearAll() {
    numbers = [];

    document.getElementById("original").innerHTML = "";
    document.getElementById("evenResult").innerHTML = "";
    document.getElementById("oddResult").innerHTML = "";
    document.getElementById("number").value = "";
}
