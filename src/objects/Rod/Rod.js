import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";
import { MathTextBox } from "../TextBox/MathTextBox.js";

function generateMathProblem() { // Adding complexity of problems
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const type = rand(1, 5);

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
      const answerVal = rand(5, 30);
      const a = b * answerVal;
      question = `${a} ÷ ${b}`;
      answer = answerVal;
      break;
    }

    // 
    case 5: {
      const a = rand(10, 50);
      const b = rand(5, 20);
      const c = rand(2, 10);

      // Example: (a + b) × c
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
    constructor(x,y) {
        super({
            position: new Vector2(x,y)
        });
        // pull rod's sprite image
        const sprite = new Sprite({
            resource: resources.images.rod,
            position: new Vector2(0, -5) // nudge upwards visually
        })
        // add sprite "body" to rod object
        this.addChild(sprite);

        


    }

    ready() {
        // rod cares about hero position, because it can be picked up
        // this gets hero position back when hero moves
        events.on("HERO_POSITION", this, pos => {
            const roundedHeroX = Math.round(pos.x);
            const roundedHeroY = Math.round(pos.y);
            // compare rounded hero pos to current position
            if (roundedHeroX === this.position.x && roundedHeroY === this.position.y){
                this.onCollideWithHero();
            }
        })      
    }

onCollideWithHero(hero) {
    // Solving puzzle while colliding with rod to obtainn rod.
    if (this.isBeingSolved) return;
    this.isBeingSolved = true;

    this.parent.isPaused = true;

    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    // Generate Math function:
    
    const correctAnswer = num1 + num2;

    const box = new MathTextBox({
        question: `Solve: ${num1} + ${num2}`,
        correctAnswer,
        onComplete: () => {

            this.collectRod(hero);


            // IF each level opens gates and rods at as icons
            // if (this.parent.revealGates) {
            //     this.parent.revealGates();
            // }

            events.emit("HERO_PICKS_UP_ITEM", {
                image: resources.images.rod,
                position: this.position
            });

            this.parent.isPaused = false;
            this.isBeingSolved = false;
        }
    });

    this.parent.addChild(box);
}

    getContent(){
        return {
            string: "I'm a rod."
        }
    }

    onPickup(hero) {
  // Pause movement / game
}

collectRod(hero) {
  // hero.inventory.add("rod");

  this.destroy(); // remove rod from map
}

}