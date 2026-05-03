// @ts-nocheck

import { GameObject } from "../../GameObject";
import { Vector2 } from "../../Vector2";

export class TimerDisplay extends GameObject {
  constructor(config) {
    super({
      position: config.position || new Vector2(10, 10)
    });

    this.totalTime = config.totalTime || 30000; // 30 seconds
    this.timeLeft = this.totalTime;
    this.onTimeout = config.onTimeout;
    this.isActive = true;

    // Animation properties
    this.pulseScale = 1;
    this.pulseDirection = 1;
    this.pulseSpeed = 0.05;
  }

  step(delta) {
    if (!this.isActive) return;

    this.timeLeft -= delta;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.isActive = false;
      if (this.onTimeout) this.onTimeout();
    }

    // Pulse animation when time is low
    if (this.timeLeft <= 10000) { // Last 10 seconds
      this.pulseScale += this.pulseDirection * this.pulseSpeed;
      if (this.pulseScale > 1.2) {
        this.pulseDirection = -1;
      } else if (this.pulseScale < 0.8) {
        this.pulseDirection = 1;
      }
    } else {
      this.pulseScale = 1;
    }
  }

  draw(ctx) {
    if (!this.isActive) return;


    // Most of this inspored by MathTextBox, but simplified and with a different style to fit the timer theme

    const x = this.position.x;
    const y = this.position.y;
    const width = 120;
    const height = 40;

    // Background with gradient
    const gradient = ctx.createRadialGradient(
      x + width / 2, y + height / 2, 5,
      x + width / 2, y + height / 2, 100
    );
    gradient.addColorStop(0, "rgba(0, 50, 100, 0.8)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0.6)");

    ctx.save();
    ctx.scale(this.pulseScale, this.pulseScale);
    ctx.translate(x + width / 2 - (x + width / 2) * this.pulseScale, y + height / 2 - (y + height / 2) * this.pulseScale);

    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, width, height);

    ctx.strokeStyle = "rgba(100, 150, 255, 0.8)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, width, height);

    // Timer text (THIS IS CRITICAL SECTION, when you have 10 seconds left)
    const timeLeftSeconds = Math.ceil(this.timeLeft / 1000);
    ctx.fillStyle = timeLeftSeconds <= 10 ? "#ff4444" : "#ffffff";
    ctx.font = "bold 16px monospace";
    ctx.textAlign = "center";
    ctx.fillText("Time: " + timeLeftSeconds + "s", x + width / 2, y + 25);

    ctx.restore();
  }

  destroy() { // classic cleanup method, but also sets isActive to false to prevent any further updates or draws
    this.isActive = false;
    super.destroy();
  }
}