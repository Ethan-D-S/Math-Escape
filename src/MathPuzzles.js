export class MathPuzzle {
  constructor(onSuccess) {
    this.active = false;
    this.question = "";
    this.answer = null;
    this.userInput = "";
    this.onSuccess = onSuccess;
  }

  generate() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;

    this.question = `${a} + ${b}`;
    this.answer = a + b;
    this.userInput = "";
    this.active = true;
  }

  submit() {
    if (parseInt(this.userInput) === this.answer) {
      this.active = false;
      this.onSuccess();
    } else {
      this.userInput = "";
      alert("Wrong answer. Try again.");
    }
  }

  handleKey(key) {
    if (!this.active) return;

    if (key === "Enter") {
      this.submit();
    } else if (key === "Backspace") {
      this.userInput = this.userInput.slice(0, -1);
    } else if (!isNaN(key)) {
      this.userInput += key;
    }
  }

  draw(ctx, canvas) {
    if (!this.active) return;

    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "30px Arial";
    ctx.fillText("Solve to Continue:", 100, 150);
    ctx.fillText(this.question, 100, 200);
    ctx.fillText(`Answer: ${this.userInput}`, 100, 250);
  }
}