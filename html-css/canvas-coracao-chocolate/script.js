const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// --- Heart (player) ---
const heartSize = 40;
let x = canvas.width / 2;   // center of the heart
let y = canvas.height / 2;
const speed = 4;

// --- Chocolate ---
const chocolateWidth = 30;
const chocolateHeight = 24;
let chocolateX = 0;         // top-left corner
let chocolateY = 0;

let score = 0;

const keys = {
  ArrowLeft: false,
  ArrowRight: false,
  ArrowUp: false,
  ArrowDown: false,
};

document.addEventListener("keydown", (event) => {
  if (event.key in keys) {
    keys[event.key] = true;
    event.preventDefault();
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key in keys) {
    keys[event.key] = false;
  }
});

// picks a new random position for the chocolate inside the canvas
function newChocolate() {
  chocolateX = Math.random() * (canvas.width - chocolateWidth);
  chocolateY = Math.random() * (canvas.height - chocolateHeight);
}

// draws a heart with curves; (cx, cy) is the center
function drawHeart(cx, cy, size) {
  const top = cy - size / 2;
  ctx.beginPath();
  ctx.moveTo(cx, top + size / 4);
  ctx.bezierCurveTo(cx, top, cx - size / 2, top, cx - size / 2, top + size / 4);
  ctx.bezierCurveTo(cx - size / 2, top + size / 2, cx, top + size * 0.75, cx, top + size);
  ctx.bezierCurveTo(cx, top + size * 0.75, cx + size / 2, top + size / 2, cx + size / 2, top + size / 4);
  ctx.bezierCurveTo(cx + size / 2, top, cx, top, cx, top + size / 4);
  ctx.fillStyle = "crimson";
  ctx.fill();
}

// draws a chocolate bar with divisions
function drawChocolate() {
  ctx.fillStyle = "#5a3825";
  ctx.fillRect(chocolateX, chocolateY, chocolateWidth, chocolateHeight);

  ctx.strokeStyle = "#3b2314";
  ctx.lineWidth = 2;
  ctx.strokeRect(chocolateX, chocolateY, chocolateWidth, chocolateHeight);

  // lines that split it into small squares
  ctx.beginPath();
  ctx.moveTo(chocolateX + chocolateWidth / 2, chocolateY);
  ctx.lineTo(chocolateX + chocolateWidth / 2, chocolateY + chocolateHeight);
  ctx.moveTo(chocolateX, chocolateY + chocolateHeight / 2);
  ctx.lineTo(chocolateX + chocolateWidth, chocolateY + chocolateHeight / 2);
  ctx.stroke();
}

// checks whether the heart's box touches the chocolate's box
function hasCollided() {
  const half = heartSize / 2;
  return (
    x + half > chocolateX &&
    x - half < chocolateX + chocolateWidth &&
    y + half > chocolateY &&
    y - half < chocolateY + chocolateHeight
  );
}

function update() {
  if (keys.ArrowLeft)  x -= speed;
  if (keys.ArrowRight) x += speed;
  if (keys.ArrowUp)    y -= speed;
  if (keys.ArrowDown)  y += speed;

  const half = heartSize / 2;
  x = Math.max(half, Math.min(canvas.width - half, x));
  y = Math.max(half, Math.min(canvas.height - half, y));

  if (hasCollided()) {
    score++;
    newChocolate();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawChocolate();
  drawHeart(x, y, heartSize);

  ctx.fillStyle = "#222";
  ctx.font = "20px Arial";
  ctx.fillText("Chocolates: " + score, 10, 25);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

newChocolate();
loop();
