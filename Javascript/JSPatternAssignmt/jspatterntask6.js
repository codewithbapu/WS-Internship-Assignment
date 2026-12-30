function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let row = " ".repeat(n - i);
        row += String(i).repeat(2 * i - 1);
        console.log(row);
    }
}

printNumberPyramid(4);