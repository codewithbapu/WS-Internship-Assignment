function getString() {
    return document.getElementById("inputpara").value;
}

function showResult(answer) {
    document.getElementById("result").innerHTML = answer;
}

function countVowels() {
    let str = getString();
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if ("aeiouAEIOU".includes(str[i])) {
            count++;
        }
    }

    showResult("Total Vowels: " + count);
}

function countConsonants() {
    let str = getString();
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (ch >= 'a' && ch <= 'z' && !"aeiou".includes(ch)) {
            count++;
        }
    }

    showResult("Total Consonants: " + count);
}

function countSpaces() {
    let str = getString();
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] == " ") {
            count++;
        }
    }

    showResult("Total Spaces: " + count);
}
function countLines() {
    let str = getString();
    let count = str.length == 0 ? 0 : str.split(/\r\n|\r|\n/).length;

    showResult("Total Lines: " + count);
}
function toLower() {
    let str = getString();

    showResult(str.toLowerCase());
}
function capitalize() {
    let str = getString();

    let result = str.charAt(0).toUpperCase() + str.slice(1);

    showResult(result);
}
function titleCase() {
    let str = getString();

    let result = str.toLowerCase().split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    showResult(result);
}
function checkPalindrome() {
    let str = getString().toLowerCase().replace(/[^a-z0-9]/g, "");

    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }

    if (str == reverse) {
        showResult("String is Palindrome");
    } else {
        showResult("String is Not Palindrome");
    }
}
function firstWord() {
    let str = getString().trim();

    let word = str.split(/\s+/)[0] || "";

    showResult("First Word: " + word);
}
function replaceSpaces() {
    let str = getString();

    let result = str.replace(/ /g, "-");

    showResult(result);
}
function reverseString() {
    let str = getString();
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }

    showResult(reverse);
}
function sortWords() {
    let str = getString().trim();

    let words = str ? str.split(/\s+/) : [];

    words.sort();

    showResult(words.join(" "));
}
function splitWords() {
    let str = getString().trim();

    let words = str ? str.split(/\s+/) : [];

    showResult(JSON.stringify(words));
}
function countCharacter() {
    let str = getString();

    let ch = prompt("Enter character to count:");

    if (ch === null || ch.length == 0) {
        showResult("Please enter a character");
        return;
    }

    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] == ch[0]) {
            count++;
        }
    }

    showResult("Character " + ch[0] + " occurs " + count + " times");
}
function removeSpecial() {
    let str = getString();

    let result = str.replace(/[^a-zA-Z0-9]/g, "");

    showResult(result);
}function checkFirstLast() {
    let str = getString().trim();

    if (str.length == 0) {
        showResult("Please enter a string");
    }
    else if (str[0].toLowerCase() == str[str.length - 1].toLowerCase()) {
        showResult("First and Last characters are same");
    }
    else {
        showResult("First and Last characters are different");
    }
}
function reverseWords() {
    let str = getString().trim();

    let words = str ? str.split(/\s+/) : [];

    let result = words.reverse().join(" ");

    showResult(result);
}
