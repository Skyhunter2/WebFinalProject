const canvas = document.getElementById('backButton');

function returnToMenu() {
    window.location.replace(
        "C:\\Users\\orion\\Documents\\College\\Junior\\WebDevolpment\\FinalProject\\menu.html",
    );
}

function findNextGen() {

    let m = matrixGrid.length, n = matrixGrid[0].length;

    // Directions of eight possible neighbors
    let directions = [
        [ 0, 1 ], [ 1, 0 ], [ 0, -1 ], [ -1, 0 ], [ 1, 1 ],
        [ -1, -1 ], [ 1, -1 ], [ -1, 1 ]
    ];

    // Iterate over the matrixGridrix
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            let live = 0;

            // Count the number of live neighbors
            for (let [dx, dy] of directions) {
                let x = i + dx, y = j + dy;

                // check if the neighbor is live
                if (x >= 0 && x < m && y >= 0 && y < n
                    && (matrixGrid[x][y] === 1
                        || matrixGrid[x][y] === 3)) {
                    live++;
                }
            }

            // If current cell is live and number of live
            // neighbors is less than 2 or greater than 3,
            // then the cell will die
            if (matrixGrid[i][j] === 1 && (live < 2 || live > 3)) {
                matrixGrid[i][j] = 3;
            }

            // If current cell is dead and number of live
            // neighbors is equal to 3, then the cell will
            // become live
            if (matrixGrid[i][j] === 0 && live === 3) {
                matrixGrid[i][j] = 2;
            }
        }
    }

    // Update and print the matrixGridrix
    for (let i = 0; i < m; i++) {

        let row = "";
        for (let j = 0; j < n; j++) {

            // value 2 represents the cell is live
            if (matrixGrid[i][j] == 2) {
                matrixGrid[i][j] = 1;
            }

            // value 3 represents the cell is dead
            if (matrixGrid[i][j] == 3) {
                matrixGrid[i][j] = 0;
            }

            row += matrixGrid[i][j] + " ";
        }
        console.log(row.trim());
    }

    return matrixGrid
}