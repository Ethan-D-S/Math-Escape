export class MathPuzzle {
  constructor(onSuccess) {
    // Setting up the variables for the puzzle
    this.active = false;
    this.question = "";
    this.answer = 0; // Starting at 0 because I'm not sure if null works with math
    this.userInput = "";
    this.onSuccess = onSuccess; // This runs the game again if we win
  }

  generate() {
    // Pick two random numbers between 1 and 10
    // I used floor so it's not a long decimal number
    var a = Math.floor(Math.random() * 10) + 1;
    var b = Math.floor(Math.random() * 10) + 1;

    // Combine them into a math problem string, in this case it is just a single addition
    this.question = a + " + " + b;
    this.answer = a + b;
    this.userInput = "";
    this.active = true;
  }

  submit() {
    // Use == because userInput is a string and answer is a number
    // Triple equals (===) made it stop working for some reason.. don't know what that's about
    if (this.userInput == this.answer) {
      this.active = false;
      this.onSuccess();
    } else {
      // If they get it wrong, clear the box and tell them
      this.userInput = "";
      alert("Wrong answer. Try again."); // alert function for standard error output
    }
  }

  handleKey(key) {
    // Don't let them type if the puzzle isn't showing
    if (this.active == false) {
      return;
    }

    if (key == "Enter") {
      this.submit();
    } else if (key == "Backspace") {
      // This deletes the last character from the string
      this.userInput = this.userInput.slice(0, -1);
    } else {
      // Checking if the key is a number 0-9
      if (key == "0" || key == "1" || key == "2" || key == "3" || key == "4" || 
          key == "5" || key == "6" || key == "7" || key == "8" || key == "9") {
        this.userInput = this.userInput + key;
      }
    }
  }

  draw(ctx, canvas) {
    // Only draw if the puzzle is active
    if (this.active == true) {
      // Make a big dark square over the whole game
      ctx.fillStyle = "rgba(0,0,0,0.7)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Text colors and fonts
      ctx.fillStyle = "white";
      ctx.font = "30px Arial";
      
      // Draw the question and what the player typed
      ctx.fillText("Solve to Continue:", 100, 150);
      ctx.fillText(this.question, 100, 200);
      ctx.fillText("Answer: " + this.userInput, 100, 250);
    }
  }
}
