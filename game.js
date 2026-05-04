const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const offset = 5;

const State = {
  running: true,
  alive: "black",
  dead: "white",
  squareSize: 20, //Size of grid squares
  gameSpeed: 30, // Add feature to change gamespeed
};

squareSize = State.squareSize

function main() {
    matrixGrid = drawGrid(squareSize);
    
    //Check if the user has slected a pre existing grid, if so import it.
    //matrixGrid = importGrid;

    drawBoard(matrixGrid);
}

main()

function drawGrid(step) {
    xCount = 0;
    yCount = 0;


    ctx.beginPath();
    ctx.strokeStyle = '#000000'; // Grid line color
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= canvas.width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        xCount++
    }

    // Horizontal lines
    for (let y = 0; y <= canvas.height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        yCount++;
    }

    ctx.stroke(); // Draw all lines in one call for better performance
    console.log("row size = " + xCount)
    console.log("col size = " + yCount)
    return createMatrix(xCount+offset, yCount+offset)
}

function createMatrix(rows, cols) {
  return Array.from({ length: rows }, () => Array(cols).fill(0));
}

function drawBoard(matrixGrid) { //Draws squares on canvas
    for (let row = 0; row < matrixGrid.length; row++) {
        for (let col = 0; col < matrixGrid[row].length; col++) {
            if(matrixGrid[row][col] == 1) {
                x = ArrayCordToGridCord(row); 
                y = ArrayCordToGridCord(col);
                drawSquareAtPostition(x, y);
            }
        } 
    }
}

function clearBoard() { //Erases squares on canvas
    for (let row = 0; row < matrixGrid.length; row++) {
        for (let col = 0; col < matrixGrid[row].length; col++) {
            if(matrixGrid[row][col] == 1) {
                matrixGrid[row][col] = 0;
                x = ArrayCordToGridCord(row); 
                y = ArrayCordToGridCord(col);
                eraseSquareAtPostition(x+2, y+2);
            }
        } 
    }
}

//Handling square

function MousePos(event) { //Check if mouse is on canvas
    const rect = canvas.getBoundingClientRect()
    x = event.clientX - rect.left
    y = event.clientY - rect.top
    if(isAlive(GridCordToArraryCord(x),GridCordToArraryCord(y))) {
        eraseSquareAtPostition(x,y)
        changeParityOfCords(x, y)
    } else {
        drawSquareAtPostition(x,y) 
        changeParityOfCords(x, y)
    }
}

// $('canvas').on('mousedown mouseup', function mouseState(e) {
//     if (e.type == "mousedown") {
//         //code triggers on hold //Scroll goes here
//         console.log("hold");
//     }
// });

document.addEventListener("click", MousePos);

function drawSquareAtPostition(x, y, fillStyle1) {
    x = x - (x % squareSize); //Maintain grid
    y = y - (y % squareSize); 
    ctx.fillStyle = fillStyle1;
    ctx.fillRect(x+1,y+1,squareSize-2,squareSize-2);
}

function eraseSquareAtPostition(x, y, fillStyle1) {
    x = x - (x % squareSize); //Maintain grid
    y = y - (y % squareSize); 
    ctx.fillStyle = fillStyle1;
    ctx.clearRect(x+1,y+1,squareSize-2,squareSize-2);
}
//Game logic (Matrix behind the game)

function changeParityOfCords(x, y) {
    row = GridCordToArraryCord(x);
    col = GridCordToArraryCord(y);
    console.log("row = " + row + " and col = " + col);

    if(matrixGrid[row][col] == 0) {
        matrixGrid[row][col] = 1;
    } else {
        matrixGrid[row][col] = 0;
    }
    //console.table(matrixGrid);
}

function GridCordToArraryCord(cord) {
    console.log()
    return Math.floor(cord / squareSize)
}

function ArrayCordToGridCord(cord){
    return cord * squareSize
}

function isAlive(x, y) {
    if (matrixGrid[x][y] == 1) {
        return true
    } else {
        return false
    }
}

//game logic 

const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('pauseButton');
const resetButton = document.getElementById('resetButton');
const randomButton = document.getElementById('randomButton');

let intervalId;

startButton.addEventListener("click", () => start()); //Set state to running here
    
stopButton.addEventListener("click", () => pauseGameLoop() )
resetButton.addEventListener("click", () => reset() )

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function start() {
    console.log("Start Clicked")
    startButton.disabled = true;
    stopButton.disabled = false;
    intervalId = setInterval(function(){ //Move first half outta loop pls
        gameLoop(State.running);
    }, State.gameSpeed);
}

function gameLoop() {
    //if (start) {}
    updatedMatrix = findNextGen(matrixGrid)
    clearBoard() //Clears matrixGrid and prevents existing cells from being shown
    matrixGrid = updatedMatrix;
    drawBoard(updatedMatrix)
}

function pauseGameLoop() {
    stopButton.disabled = true;
    startButton.disabled = false;
    clearInterval(intervalId);
}

function reset() { //Find way to stop game !!!
    clearInterval(intervalId);
    intervalId = null; 

    startButton.disabled = false;
    stopButton.disabled = true;

    State.running = false;
    clearBoard(true)
}


function random() {
    for(i = 0; i < matrixGrid.length; i++) {
        for(j = 0; j < matrixGrid[0].length; i++) {
            matrixGrid[i][j] = Math.floor(getRandomInt(0, 2));
        }
    }
    return matrixGrid;
}

function displauyRandomGrid() {
    console.log("Randomized!!!");
    matrixGrid = random(matrixGrid);
    console.log(matrixGrid);
    drawBoard(matrixGrid);
}

resetButton.addEventListener("Click", () => displauyRandomGrid())

//Navigation

const backButton = document.getElementById('backButton');

function returnToMenu() {
    window.location.replace(
        "C:\\Users\\orion\\Documents\\College\\Junior\\WebDevolpment\\FinalProject\\menu.html",
    );
}

//logic - eventually implement this yourself loser - taken from GEEKsforGeeks

function findNextGen(mat) {
let m = mat.length, n = mat[0].length;

    // for storing the result
    let nextGen = Array.from({length: m}, () => Array(n).fill(0));

    // Directions of eight possible neighbors
    let directions = [
        [0,1], [1,0], [0,-1], [-1,0],
        [1,1], [-1,-1], [1,-1], [-1,1]
    ];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            // Count live neighbors
            let live = 0;
            for (let [dx, dy] of directions) {
                let x = i + dx;
                let y = j + dy;

                if (x >= 0 && x < m && y >= 0 && y < n && mat[x][y] === 1) {
                    live++;
                }
            }

            // Apply rules
            if (mat[i][j] === 1 && (live < 2 || live > 3))
                nextGen[i][j] = 0;
            else if (mat[i][j] === 0 && live === 3)
                nextGen[i][j] = 1;
            else
                nextGen[i][j] = mat[i][j];
        }
    }

    return nextGen;
}

//Figure out how to do this one yourself
function findNextGenCustom(mat) {
    let m = mat.length, n = mat[0].length;

    // for storing the result
    let nextGen = Array.from({length: m}, () => Array(n).fill(0));

    // Directions of eight possible neighbors
    let directions = [
        [0,1], [1,0], [0,-1], [-1,0],
        [1,1], [-1,-1], [1,-1], [-1,1]
    ];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            for (let [neighborX, neighborY] of directions) {
                x = i + neighborX; y = j + neighborY;
                
                //check all neibors, determine if cell is alive or dead

                //if() {}
            }
        }
    }

     //Run through and update matrix
    return nextGen;
}


