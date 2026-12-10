let tasks = [];

function addTask() {
    let task = document.getElementById("task").value;

    if (task == "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);
    displayTasks();

    document.getElementById("task").value = "";
}
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(function(item, index) {
        let li = document.createElement("li");
        li.innerHTML = item;

        let btn = document.createElement("button");
        btn.innerHTML = "Delete";

        btn.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function clearAll() {
    tasks = [];
    displayTasks();
}
