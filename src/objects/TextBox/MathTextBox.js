// @ts-nocheck

import { GameObject } from "../../GameObject";

export class MathTextBox extends GameObject {
  constructor(config) {
    super({});

    this.question = config.question;
    this.correctAnswer = config.correctAnswer;
    this.onComplete = config.onComplete;
    this.onFail = config.onFail; // New callback for when they run out of tries

    this.userInput = "";
    this.attempts = 3; // Start with 3 chances
    this.timer = 30000; // 30 seconds in milliseconds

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
        this.attempts -= 1; // Reduce attempts

        // If no attempts left, close the box and fail
        if (this.attempts <= 0) {
          this.cleanup();
          if (this.onFail) this.onFail();
        }
      }
    } else if (e.key === "Backspace") {
      this.userInput = this.userInput.slice(0, -1);
    } else if (!isNaN(e.key)) {
      this.userInput += e.key;
    }
  }

  step(delta) {
    this.timer -= delta;
    if (this.timer <= 0) {
      this.cleanup();
      if (this.onFail) this.onFail();
    }
  }

  cleanup() {
    document.removeEventListener("keydown", this.handleKeyPress);
    this.destroy();
  }

  draw(ctx) {
    const x = 60;
    const y = 40;
    const width = 186;
    const height = 90;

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
    ctx.fillRect(x + 12, y + 40, width - 24, 28);

    ctx.strokeStyle = "rgba(180, 80, 255, 0.6)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 12, y + 40, width - 24, 28);

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px monospace";
    ctx.fillText("= " + this.userInput, x + 18, y + 60);

    if (Math.floor(Date.now() / 500) % 2 === 0) {
      const textWidth = ctx.measureText("= " + this.userInput).width;
      ctx.fillRect(x + 18 + textWidth + 2, y + 48, 6, 14);
    }

    // Display remaining attempts
    ctx.fillStyle = this.attempts === 1 ? "#ff4444" : "rgba(200, 200, 255, 0.6)";
    ctx.font = "10px monospace";
    ctx.fillText("Attempts: " + this.attempts, x + 12, y + 76);

    // Display timer
    const timeLeft = Math.ceil(this.timer / 1000);
    ctx.fillStyle = timeLeft <= 10 ? "#ff4444" : "rgba(200, 200, 255, 0.6)";
    ctx.font = "10px monospace";
    ctx.fillText("Time: " + timeLeft + "s", x + 12, y + 88);
  }
}
