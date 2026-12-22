console.log("I am ALIVE! HAHAHAHAHAHAHAHAHAHAHAHA")
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const birdPlayer = new Image()
birdPlayer.src = "static/frame-1.png"
const pipe = new Image()
pipe.src = "static/pipe.png"
const pipeflipped = new Image()
pipeflipped.src = "static/pipeflipped.png"
let x = 0;
let y = 30;
let Xwall = 380;
let WH = 0;
const wallY = 0;
let xplayer = 40;
let scoreTrue = false;
up = false;
score = 0;
gameover = false;
function draw() {
    let bird = ctx.drawImage(birdPlayer, xplayer, y, 40, 40)
}
function newWall() {
    WH = Math.floor(Math.random() * (canvas.height - 100));
}
function drawWall() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    draw();
    let wallOne = ctx.drawImage(pipeflipped, Xwall, wallY, 40, WH);
    let secondWH = 400-WH-100;
    let wallTwo = ctx.drawImage(pipe, Xwall, WH + 100, 40, secondWH);
}
function moveWall() {
    Xwall -= 1;
    if (Xwall < -20) {
        Xwall = 380;
        newWall();
        wallNew = true;
        scoreTrue = false;
    }
}
function startGame() {
    const regJump = document.addEventListener("keydown", async (event) => {
        if (event.key === "ArrowUp" || event.key === "w" || event.key === " ") {
            for (let i = 0; i < 25; i++) {
                y -= 3;
                await new Promise(resolve => setTimeout(resolve, 400 / 60));
                draw();
            }
            up = true;
            await new Promise(resolve => setTimeout(resolve, 10000 / 60));
        }
    });
    const tapJump = canvas.addEventListener("click", async (event) => {
        for (let i = 0; i < 25; i++) {
            y -= 3;
            await new Promise(resolve => setTimeout(resolve, 400 / 60));
            draw();
        }
        up = true;
        await new Promise(resolve => setTimeout(resolve, 10000 / 60));
    });
    console.log("I am ALIVE! HAHAHAHAHAHAHAHAHAHAHAHA (again)")
    x = 0;
    y = 30;
    Xwall = 380;
    WH = 0;
    xplayer = 40;
    scoreTrue = false;
    up = false;
    score = 0;
    gameover = false;
    document.getElementById("GAMEOVER")?.remove();
    clearInterval(main_menu);
    draw();
    newWall();
    drawWall();
    moveWall();
    const jumpCheck = window.setInterval(() => {
        if (up === true) {
            up = false;
        } else {
            y += 1.5;
            draw();
            drawWall();
            moveWall();
        }
    }, 10);
    const scoreLoop = window.setInterval( async () => {
        if (Xwall + 20 < xplayer && gameover === false && scoreTrue === false) {
            scoreTrue = true;
            score += 1;
            document.getElementById("score").innerHTML = score;
        }
    }, 10);
    const collisionCheck = window.setInterval(() => {
        if (xplayer + 20 > Xwall && xplayer < Xwall + 20 && scoreTrue === false) {
            if (y < WH || y > WH + 100) {
                if (gameover === false) {
                    const GAMEOVER = document.createElement("h1");
                    GAMEOVER.style.color = "red";
                    GAMEOVER.id = "GAMEOVER";
                    GAMEOVER.innerHTML = "GAME OVER";
                    document.body.appendChild(GAMEOVER);
                    gameover = true;
                    clearInterval(jumpCheck);
                    clearInterval(collisionCheck);
                    clearInterval(gameLoop);
                    clearInterval(scoreLoop);
                }
                else {
                    return;
                }
            }
        }
    }, 10);
    const gameLoop = window.setInterval(() => {
        if (y > canvas.height - 20) {
            if (gameover === false) {
                const GAMEOVER = document.createElement("h1");
                GAMEOVER.style.color = "red";
                GAMEOVER.innerHTML = "GAME OVER";
                GAMEOVER.id = "GAMEOVER";
                document.body.appendChild(GAMEOVER);
                gameover = true;
                clearInterval(jumpCheck);
                clearInterval(collisionCheck);
                clearInterval(gameLoop);
                clearInterval(scoreLoop);
            }
            else {
                return;
            }
        }
        else if (y < 0) {
            y = 0;
        }
    }, 10); 
}
const main_menu = setInterval(() => {
    draw();
}, 1000 / 60);
