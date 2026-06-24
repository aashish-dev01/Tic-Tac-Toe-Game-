let boxes = document.querySelectorAll(".box")
let turn = document.querySelector(".game-info p")
let resetbtn = document.querySelector(".reset-btn")
let playerX = true;

const winPatterns = [
    [0, 1, 2], // Row 1
    [3, 4, 5], // Row 2
    [6, 7, 8], // Row 3

    [0, 3, 6], // Column 1
    [1, 4, 7], // Column 2
    [2, 5, 8], // Column 3

    [0, 4, 8], // Main diagonal
    [2, 4, 6]  // Anti-diagonal
];



let resetgame = () => {

    playerX = true;
    turn.innerText = "Player X's Turn";
               turn.style.fontSize = "";
                turn.style.backgroundColor = "";
                resetbtn.style.backgroundColor = "";

    for (box of boxes) {
        box.innerText = "";
         box.style.backgroundColor = ""; // default color
        box.disabled = false;
    }

}

resetbtn.addEventListener("click", () => {
    resetgame();

})

boxes.forEach(box => {
    box.addEventListener("click", () => {
        if (playerX === true) {
            box.innerText = "X"
            turn.innerText = "Player O's Turn"

            playerX = false;
        }
        else {
            box.innerText = "O"
            turn.innerText = "Player X's Turn"
            playerX = true;

        }

        box.disabled = true;  // only clikable once
        checkwinner();
    })



});


let checkwinner = () => {
    let winnerFound = false;
    for (let pattern of winPatterns) {
        pos1val = boxes[pattern[0]].innerText; // box no.0 which is first box 
        pos2val = boxes[pattern[1]].innerText;   // box no.1 which is second box 
        pos3val = boxes[pattern[2]].innerText;    // box no.2 which is third box 

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner");
                turn.innerText = `Winner is ${pos1val}`;
                boxes[pattern[0]].style.backgroundColor = "red";
                boxes[pattern[1]].style.backgroundColor = "red";
                boxes[pattern[2]].style.backgroundColor = "red";
               turn.style.fontSize = "2rem";
                turn.style.backgroundColor = "yellow";
                resetbtn.style.backgroundColor = "yellow";

                for (box of boxes) {
                    box.disabled = true;

                }
               

            }
                

            
        }

    }
        if (!winnerFound) {
        let filledBoxes = 0;

        for (let box of boxes) {
            if (box.innerText !== "") {
                filledBoxes++;
            }
        }

        if (filledBoxes === 9) {
            turn.innerText = "Game Draw!";
            turn.style.fontSize = "2rem";
                turn.style.backgroundColor = "yellow";
                 resetbtn.style.backgroundColor = "yellow";

        }
    }
};





