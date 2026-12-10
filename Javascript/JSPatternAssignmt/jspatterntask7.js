function printPascalsTriangle(n) {
    for (let i = 0; i < n; i++) {
        let row = " ".repeat(n - i);
        let num = 1;

        for (let j = 0; j <= i; j++) {
            row += num + " ";
            num = num * (i - j) / (j + 1);
        }

        console.log(row);
    }
}

printPascalsTriangle(5);