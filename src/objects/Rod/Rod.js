import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";
import { MathTextBox } from "../TextBox/MathTextBox.js";
import { TimerDisplay } from "../TextBox/TimerDisplay.js";

// Track global rod count to scale difficulty
let rodsCollectedCount = 0;

function generateMathProblem() {
  const rand = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  /**
   * WEIGHTING ALGORITHM
   * We assign a 'weight' to each case. Higher weight = higher chance.
   * We shift these weights based on rodsCollectedCount.
   */
  const weights = [
    Math.max(5, 40 - rodsCollectedCount * 5), // Case 1: Addition (Starts high, drops)
    Math.max(5, 30 - rodsCollectedCount * 3), // Case 2: Subtraction
    20 + rodsCollectedCount * 2,               // Case 3: Multiplication (Increases)
    10 + rodsCollectedCount * 4,               // Case 4: Division (Increases)
    5 + rodsCollectedCount * 6                 // Case 5: Expressions (Increases fast)
  ];

  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  let randomRoll = rand(0, totalWeight);
  let type = 1;

  for (let i = 0; i < weights.length; i++) {
    if (randomRoll <= weights[i]) {
      type = i + 1;
      break;
    }
    randomRoll -= weights[i];
  }

  let question = "";
  let answer = 0;

  switch (type) {

    // Addition
    case 1: {
      const a = rand(50, 500);
      const b = rand(50, 500);
      question = `${a} + ${b}`;
      answer = a + b;
      break;
    }

    // Subtraction 
    case 2: {
      const a = rand(100, 600);
      const b = rand(10, a);
      question = `${a} - ${b}`;
      answer = a - b;
      break;
    }

    // Multiplication
    case 3: {
      const a = rand(5, 25);
      const b = rand(5, 20);
      question = `${a} × ${b}`;
      answer = a * b;
      break;
    }

    // Division
    case 4: {
      const b = rand(2, 12);
      const result = rand(5, 30);
      const a = b * result;
      question = `${a} ÷ ${b}`;
      answer = result;
      break;
    }

    // Let's have multiple expressions with the const parameters 
    case 5: {
      const a = rand(10, 50);
      const b = rand(5, 20);
      const c = rand(2, 10);
      question = `(${a} + ${b}) × ${c}`;
      answer = (a + b) * c;
      break;
    }
  }

  return {
    question: "Solve: " + question,
    answer
  };
}

export class Rod extends GameObject {
  constructor(x, y) {
    super({
      position: new Vector2(x, y)
    });

    const sprite = new Sprite({
      resource: resources.images.rod,
      position: new Vector2(0, -5)
    });

    this.addChild(sprite);
  }

  ready() {
    events.on("HERO_POSITION", this, pos => {
      const roundedHeroX = Math.round(pos.x);
      const roundedHeroY = Math.round(pos.y);

      if (
        roundedHeroX === this.position.x &&
        roundedHeroY === this.position.y
      ) {
        this.onCollideWithHero();
      }
    });
  }

  onCollideWithHero(hero) {
    if (this.isBeingSolved) return;
    this.isBeingSolved = true;

    this.parent.isPaused = true;

    // Let's genrate this here
    const problem = generateMathProblem();

    const timerDisplay = new TimerDisplay({
      totalTime: 30000,
      onTimeout: () => {
        // Same as failing the math problem
        this.parent.isPaused = false;
        this.isBeingSolved = false;
        timerDisplay.destroy();
      }
    });

    const box = new MathTextBox({
      question: problem.question,
      correctAnswer: problem.answer,

      onComplete: () => {
        // Increment difficulty counter on success
        rodsCollectedCount++;

        this.collectRod(hero);

        events.emit("HERO_PICKS_UP_ITEM", {
          image: resources.images.rod,
          position: this.position
        });

        this.parent.isPaused = false;
        this.isBeingSolved = false;
        timerDisplay.destroy();
      },

      // New fail handler
      onFail: () => {
        this.parent.isPaused = false;
        this.isBeingSolved = false;
        timerDisplay.destroy();
        // Notice we do NOT call collectRod or emit the pickup event here.
        // The rod stays on the ground for them to try again later.
      }
    });

    this.parent.addChild(timerDisplay);
    this.parent.addChild(box);
  }

  getContent() {
    return {
      string: "I'm a rod."
    };
  }

  collectRod(hero) {
    // When we get inventry working up again
    // hero.inventory.add("rod");

    this.destroy();
  }
}
