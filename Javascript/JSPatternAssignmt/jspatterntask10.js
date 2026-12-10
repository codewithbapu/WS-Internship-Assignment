function printZigZag(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < 2 * n; j++) {
            if ((i + j) % 4 === 0 || (i - j) % 4 === 0) {
                row += "* ";
            } else {
                row += "  ";
            }
        }

        console.log(row);
    }
}

printZigZag(5);