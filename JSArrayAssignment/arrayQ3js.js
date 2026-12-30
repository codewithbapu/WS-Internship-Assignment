let names = ["Audi", "BMW", "Honda", "Tata", "Toyota"];
function searchName() {
    let value = document.getElementById("search").value;
    let result = document.getElementById("result");

    let found = false;

    for (let i = 0; i < names.length; i++) {
        if (names[i].toLowerCase() == value.toLowerCase()) {
            result.innerHTML = "<span class='found'>" + names[i] + "</span>";
            found = true;
            break;
        }
    }

    if (found == false) {
        result.innerHTML = "No matches found";
    }
}
