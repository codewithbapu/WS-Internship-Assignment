
let names = ["Gaurav", "Aditya", "Bapu", "Pawan", "Pralhad"];

function displayNames() {
    document.getElementById("list").innerHTML = names.join(", ");
}

function addName() {
    let name = document.getElementById("name").value;

    if (name != "") {
        names.push(name);
        displayNames();
        document.getElementById("name").value = "";
    }
}

function sortNames() {
    names.sort();
    displayNames();
}

function resetNames() {
    names = [];
    displayNames();
}

displayNames();
