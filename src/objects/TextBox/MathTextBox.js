// @ts-nocheck

import { GameObject } from "../../GameObject";

export class MathTextBox extends GameObject {
  constructor(config) {
    super({});

    this.question = config.question;
    this.correctAnswer = config.correctAnswer;
    this.onComplete = config.onComplete;

    this.userInput = "";

    this.handleKeyPress = this.handleKeyPress.bind(this);
    document.addEventListener("keydown", this.handleKeyPress);
  }

  handleKeyPress(e) {
    if (e.key === "Enter") {
      if (Number(this.userInput) === this.correctAnswer) {
        this.cleanup();
        this.onComplete(true);
      } else {
        this.userInput = ""; // reset on wrong
      }
    } else if (e.key === "Backspace") {
      this.userInput = this.userInput.slice(0, -1);
    } else if (!isNaN(e.key)) {
      this.userInput += e.key;
    }
  }

  cleanup() {
    document.removeEventListener("keydown", this.handleKeyPress);
    this.destroy();
  }

  draw(ctx) {
  const x = 40;
  const y = 140;
  const width = 260;
  const height = 110;

  
  const gradient = ctx.createRadialGradient(
    x + width / 2, y + height / 2, 10,
    x + width / 2, y + height / 2, 180
  );
  gradient.addColorStop(0, "rgba(80, 0, 120, 0.25)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(x - 20, y - 20, width + 40, height + 40);

  
  ctx.fillStyle = "rgba(10, 10, 20, 0.92)";
  ctx.fillRect(x, y, width, height);

 
  ctx.strokeStyle = "rgba(180, 80, 255, 0.8)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);

  
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);

  
  ctx.fillStyle = "#d8c6ff";
  ctx.font = "bold 16px monospace";
  ctx.fillText(this.question, x + 16, y + 32);

  
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(x + 12, y + 60, width - 24, 28);

  
  ctx.strokeStyle = "rgba(180, 80, 255, 0.6)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 12, y + 60, width - 24, 28);

  
  ctx.fillStyle = "#ffffff";
  ctx.font = "16px monospace";
  ctx.fillText("> " + this.userInput, x + 18, y + 80);

  
  if (Math.floor(Date.now() / 500) % 2 === 0) {
    const textWidth = ctx.measureText("> " + this.userInput).width;
    ctx.fillRect(x + 18 + textWidth + 2, y + 68, 6, 14);
  }

  
  ctx.fillStyle = "rgba(200, 200, 255, 0.4)";
  ctx.font = "10px monospace";
  ctx.fillText("Press ENTER to submit", x + 14, y + height - 8);
}
}