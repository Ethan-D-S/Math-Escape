import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";

// Exit tracks hero position, and emits HERO_EXITS when hero steps on exit cell.
// Exit's parent (level, usually) will handle the signal in its ready() function

export class Exit extends GameObject {
    // receive destination and pass into exit signal
    constructor(x, y, destination) {
        // exit receives a position for placement in level
        super({
            position: new Vector2(x,y)
        });
        this.destination = destination;
        this.addChild(new Sprite({
            resource: resources.images.exit
        }))
    }

    // exit emits a signal up the tree when the hero enters its space
    ready() {
        // rod cares about hero position, because it can be picked up
        // this gets hero position back when hero moves
        events.on("HERO_POSITION", this, pos => {
            const roundedHeroX = Math.round(pos.x);
            const roundedHeroY = Math.round(pos.y);
            // compare rounded hero pos to current position
            if (roundedHeroX === this.position.x && roundedHeroY === this.position.y){
                events.emit("HERO_EXITS", this.destination)
            }
        })  
    }

    getContent(){
        return {
            string: "This exit leads to: " + this.destination
        }
    }

}
/*




*/