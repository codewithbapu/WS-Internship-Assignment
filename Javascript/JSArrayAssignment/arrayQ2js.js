let marks = [];

function addMarks() {
    let m = Number(document.getElementById("marks").value);

    if (document.getElementById("marks").value == "" || m < 0 || m > 100) {
        alert("Enter valid marks");
        return;
    }

    marks.push(m);
    document.getElementById("marks").value = "";
}

function calculate() {
    if (marks.length == 0) {
        alert("Please add marks first");
        return;
    }

    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total = total + marks[i];
    }

    let average = total / marks.length;
    let highest = Math.max(...marks);
    let lowest = Math.min(...marks);

    document.getElementById("result").innerHTML =
        "Total Marks: " + total + "<br>" +
        "Average Marks: " + average.toFixed(2) + "<br>" +
        "Highest Mark: " + highest + "<br>" +
        "Lowest Mark: " + lowest;
}

function reset() {
    marks = [];
    document.getElementById("marks").value = "";
    document.getElementById("result").innerHTML = "";
}
