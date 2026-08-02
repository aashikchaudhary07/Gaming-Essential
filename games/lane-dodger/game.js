// games/lane-dodger/game.js

const player = document.getElementById("player");
const road = document.querySelector(".road");

const scoreBox = document.getElementById("score");
const finalScore = document.getElementById("finalScore");

const menu = document.getElementById("menu");
const gameOverScreen = document.getElementById("gameOver");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");

const laneX = [23, 130, 237];

let lane = 1;
let score = 0;
let speed = 10;

let playing = false;
let paused = false;

let enemies = [];

// Player
player.style.left = laneX[lane] + "px";
player.innerHTML = "🚙";

startBtn.onclick = () => {
    menu.style.display = "none";
    playing = true;
    gameLoop();
};

pauseBtn.onclick = () => {
    if (!playing) return;
    paused = !paused;
    pauseBtn.innerText = paused ? "Resume" : "Pause";
};

document.addEventListener("keydown", (e) => {
    if (!playing || paused) return;

    if (e.key === "ArrowLeft" && lane > 0) {
        lane--;
        player.style.left = laneX[lane] + "px";
    }

    if (e.key === "ArrowRight" && lane < 2) {
        lane++;
        player.style.left = laneX[lane] + "px";
    }
});

let touchStart = 0;

road.addEventListener("touchstart", (e) => {
    touchStart = e.touches[0].clientX;
});

road.addEventListener("touchend", (e) => {
    if (!playing || paused) return;

    let diff = e.changedTouches[0].clientX - touchStart;

    if (diff > 40 && lane < 2) {
        lane++;
        player.style.left = laneX[lane] + "px";
    }

    if (diff < -40 && lane > 0) {
        lane--;
        player.style.left = laneX[lane] + "px";
    }
});

function createEnemy() {
    const enemy = document.createElement("div");
    enemy.className = "enemy";
    enemy.innerHTML = "🚗";

    const enemyLane = Math.floor(Math.random() * 3);

    enemy.style.left = laneX[enemyLane] + "px";
    enemy.style.top = "-120px";

    road.appendChild(enemy);

    enemies.push({
        el: enemy,
        lane: enemyLane,
        y: -120
    });
}

setInterval(() => {
    if (playing && !paused) {
        createEnemy();
    }
}, 800);

function gameLoop() {
    if (!playing) return;

    if (!paused) {

        for (let i = enemies.length - 1; i >= 0; i--) {

            let car = enemies[i];

            car.y += speed;
            car.el.style.top = car.y + "px";

            if (car.lane === lane && car.y > 470 && car.y < 560) {
                playing = false;
                finalScore.innerText = "Score : " + score;
                gameOverScreen.style.display = "flex";
            }

            if (car.y > 700) {
                score += 10;
                scoreBox.innerText = "Score : " + score;

                speed = 10 + Math.floor(score / 50);

                car.el.remove();
                enemies.splice(i, 1);
            }
        }

    }

    requestAnimationFrame(gameLoop);
}