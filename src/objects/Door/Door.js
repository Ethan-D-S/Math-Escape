import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";


// DOOR functions like an exit, but requires a key, and has open/closed states like a chest.
// Design-wise, most exits should be locked behind doors.

// At this point, door is just a sprite
// TODO: use exit logic to make doors work.
// Doors move between rooms in the same level


export class Door extends GameObject {
    constructor(x, y, destination) {
        // exit receives a position for placement in level
        super({
            position: new Vector2(x,y)
        });
        this.destination = destination;
        this.body = new Sprite({

            resource: resources.images.door,
            frameSize: new Vector2(16,16),
            hFrames: 1,
            vFrames: 2,
            frame: 0,
            position: new Vector2(0,0),
        })
        // attach sprite to chest game object
        this.addChild(this.body);

        // door state, default to false in game
        this.open = true;
        this.body.frame = 1;
    }


    // ready() {




    //     events.on("HERO_POSITION", this, pos => {
    //         const roundedHeroX = Math.round(pos.x);
    //         const roundedHeroY = Math.round(pos.y);
    //         // compare rounded hero pos to current position
    //         if (roundedHeroX === this.position.x && roundedHeroY === this.position.y){
    //             // level switching handled up the tree    
    //             events.emit("HERO_EXITS", this.destination)
    //         }
    //     })  
    // }
}