"use strict";

const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");

const game = {
  width: 0,
  height: 0,
  lastTime: 0,
};

function resizeCanvas() {
  const scale = Math.max(1, window.devicePixelRatio || 1);
  const bounds = canvas.getBoundingClientRect();

  game.width = Math.max(1, bounds.width);
  game.height = Math.max(1, bounds.height);

  canvas.width = Math.round(game.width * scale);
  canvas.height = Math.round(game.height * scale);

  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function update(deltaTime) {
  // Game state updates will be added in later phases.
}

function render() {
  context.clearRect(0, 0, game.width, game.height);

  context.fillStyle = "#0f172a";
  context.fillRect(0, 0, game.width, game.height);

  context.fillStyle = "#f8fafc";
  context.font = "700 clamp(24px, 5vw, 64px) Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(
    "WORD BUILDER – G0377",
    game.width / 2,
    game.height / 2
  );
}

function gameLoop(timestamp) {
  const deltaTime = game.lastTime === 0
    ? 0
    : Math.min((timestamp - game.lastTime) / 1000, 0.1);

  game.lastTime = timestamp;

  update(deltaTime);
  render();

  window.requestAnimationFrame(gameLoop);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
window.requestAnimationFrame(gameLoop);
