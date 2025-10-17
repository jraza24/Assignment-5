let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

// Initialize the game by setting the value inside next-lbl to nextPlayer
document.getElementById('next-lbl').innerText = nextPlayer;

// This call will create the buttons needed for the gameboard.
createGameBoard();

function createGameBoard() {
    // Programmatically add a button to each cell in the gameboard
    for (let i = 1; i <= 9; i++) {
        let cell = document.getElementById('c' + i);

        // Create button with label "[ ]"
        let btn = document.createElement('button');
        btn.innerText = "[ ]";

        // Add click event listener
        btn.addEventListener('click', takeCell);

        // Append button to the cell
        cell.appendChild(btn);
    }
}

// This function responds to a click event on any of the board buttons.
function takeCell(event) {
    let btn = event.target;

    // Replace "[ ]" with the current player's symbol
    btn.innerText = `[${nextPlayer}]`;

    // Disable the button so it cannot be clicked again
    btn.disabled = true;

    // Switch player
    nextPlayer = (nextPlayer === 'X') ? 'O' : 'X';

    // Update the next-lbl display
    document.getElementById('next-lbl').innerText = nextPlayer;

    // Check if the game is over
    if (isGameOver()) {
        document.getElementById('game-over-lbl').innerHTML = "<h1>Game Over</h1>";
    }
}

function isGameOver() {
    // Return true if all buttons are disabled
    let buttons = document.querySelectorAll('button');
    for (let i = 0; i < buttons.length; i++) {
        if (!buttons[i].disabled) {
            return false;
        }
    }
    return true;
}