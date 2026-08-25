let b = document.querySelectorAll(".box");
let r = document.querySelector("#rst");
let m = document.querySelector(".msgbox");
let n = document.querySelector("#new");
let p = document.querySelector("#msg");

let turno = 1;

const arrw = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

b.forEach((box) => {
    box.addEventListener("click", () => {

        if (turno) {
            box.innerText = "O";
            turno = 0;
        }
        else {
            box.innerText = "X";
            turno = 1;
        }

        box.disabled = true;

        checkWin();
    });
});

const showwin = (winner) => {
    p.innerText = `CONGRATULATIONS, WINNER IS ${winner}`;
    m.classList.remove("hide");

    for (let box of b) {
        box.disabled = true;
    }
};

const showDraw = () => {
    p.innerText = "GAME DRAW!";
    m.classList.remove("hide");

    for (let box of b) {
        box.disabled = true;
    }
};

const checkWin = () => {

    for (let x of arrw) {

        let p1 = b[x[0]].innerText;
        let p2 = b[x[1]].innerText;
        let p3 = b[x[2]].innerText;

        if (
            p1 != "" &&
            p2 != "" &&
            p3 != "" &&
            p1 == p2 &&
            p2 == p3
        ) {
            showwin(p1);
            return;
        }
    }

    // Check draw
    let filled = true;

    for (let box of b) {
        if (box.innerText == "") {
            filled = false;
            break;
        }
    }

    if (filled) {
        showDraw();
    }
};

const resetGame = () => {

    turno = 1;

    for (let box of b) {
        box.disabled = false;
        box.innerText = "";
    }

    m.classList.add("hide");
};

n.addEventListener("click", resetGame);
r.addEventListener("click", resetGame);
