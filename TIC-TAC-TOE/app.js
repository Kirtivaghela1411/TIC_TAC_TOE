let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let newGame = document.querySelector("#new-btn");
let msg_container = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let msg_container2 = document.querySelector(".msg-container2");
let msg_2 = document.querySelector("#msg2");

let turnO = true; 
let winnerFound = false;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

// New game button
const new2Game = () => {
  enableBtn();
};

// Reset button (only shown for ties)
const resetGame = () => {
  enableBtn();
};

// Handle clicking each box
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("o-color");
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("x-color");
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

// Disable all boxes
const disableBtn = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

// Enable all boxes + reset state
const enableBtn = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }

  // Reset game state
  winnerFound = false;
  turnO = true;

  // Hide both messages
  msg_container.classList.add("hide");
  msg_container2.classList.add("hide");
};

// Show winner UI
const showWinner = (winner) => {
  msg.innerText = `Congratulations , Winner is ${winner}`;
  msg_container.classList.remove("hide");
  disableBtn();
};

// Show tie UI
const gameTied = () => {
  msg_2.innerText = `The Match is Tied. Press Reset to Play Again`;
  msg_container2.classList.remove("hide");
};

// Check for winner or tie
const checkWinner = () => {
  // Winner check
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        winnerFound = true;
        showWinner(pos1Val);
        return; // stop here, do NOT check tie
      }
    }
  }

  // Tie check (only if no winner)
  if (!winnerFound) {
    let boardFull = true;

    for (let box of boxes) {
      if (box.innerText === "") {
        boardFull = false;
        break;
      }
    }

    if (boardFull) {
      gameTied();
    }
  }
};

reset.addEventListener("click", resetGame);
newGame.addEventListener("click", new2Game);
