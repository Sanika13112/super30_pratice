
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

let snake;
let food;
let direction;
let score;
let game;
let running = false;
let gameOver = false;

function createFood() {
    return {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
}

function draw() {
    ctx.fillStyle = "#172b22";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff4545";
    ctx.fillRect(food.x + 2, food.y + 2, box - 4, box - 4);

    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#ffdf5d" : "#39ff88";
        ctx.fillRect(part.x + 1, part.y + 1, box - 2, box - 2);
    });
}

function startGame() {
    clearInterval(game);

    snake = [{ x: 200, y: 200 }];
    food = createFood();
    direction = "RIGHT";
    score = 0;
    running = true;
    gameOver = false;

    document.getElementById("score").innerText = score;
    document.getElementById("message").innerText = "Game Started! Good luck!";

    draw();

    game = setInterval(update, 120);
}

document.addEventListener("keydown", function(event) {
    const keys = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT"
    };

    const newDirection = keys[event.key];

    if (!newDirection) return;

    event.preventDefault();

    if (!running) return;

    if (newDirection === "UP" && direction !== "DOWN") direction = "UP";
    if (newDirection === "DOWN" && direction !== "UP") direction = "DOWN";
    if (newDirection === "LEFT" && direction !== "RIGHT") direction = "LEFT";
    if (newDirection === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
});

function update() {
    let head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    const eating = head.x === food.x && head.y === food.y;

    if (
        head.x < 0 || head.y < 0 ||
        head.x >= canvas.width || head.y >= canvas.height ||
        snake.slice(0, eating ? snake.length : -1)
             .some(part => part.x === head.x && part.y === head.y)
    ) {
        clearInterval(game);
        running = false;
        gameOver = true;
        document.getElementById("message").innerText =
            "💀 Game Over! Final Score: " + score;
        return;
    }

    snake.unshift(head);

    if (eating) {
        score++;
        document.getElementById("score").innerText = score;

        do {
            food = createFood();
        } while (snake.some(part => part.x === food.x && part.y === food.y));
    } else {
        snake.pop();
    }

    draw();
}
