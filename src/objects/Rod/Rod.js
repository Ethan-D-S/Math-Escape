import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";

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
    if (this.isBeingSolved) return;
    this.isBeingSolved = true;

    this.parent.isPaused = true;

    // Create math problem
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const correctAnswer = num1 + num2;

    const askQuestion = () => {
        const input = prompt(`Solve: ${num1} + ${num2}`);

        if (input === null) {
            // player cancelled → unpause and allow retry later
            this.parent.isPaused = false;
            this.isBeingSolved = false;
            return;
        }

        if (parseInt(input) === correctAnswer) {
            // correct
            this.collectRod(hero);

            if (this.parent.revealGates) {
                this.parent.revealGates();
            }

            events.emit("HERO_PICKS_UP_ITEM", {
                image: resources.images.rod,
                position: this.position
            });

            this.parent.isPaused = false;

        } else {
            alert("Wrong! Try again.");
            askQuestion(); // retry
        }
    };

    askQuestion();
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
