import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";
import { playSound } from "../../Audio";

export class Chest extends GameObject {
    constructor(x,y) {
        super({
            position: new Vector2(x,y)
        });

        // sprite body
        this.body = new Sprite({

            resource: resources.images.chest,
            frameSize: new Vector2(16,16),
            hFrames: 1,
            vFrames: 2,
            frame: 0,
            position: new Vector2(0,0),
        })
        // attach sprite to chest game object
        this.addChild(this.body);

        // chest state, default to false
        this.open = false;

    }   
    
    ready(){
        // subscribe to this event
        events.on("HERO_REQUESTS_ACTION", this, requestedObject => {
            // make sure request is for this chest before continuing 
            if (requestedObject !== this) {
                return;
            }
            this.onHeroSelect();
        })
    }

    onHeroSelect(){
        // if chest is open, do nothing
        if (this.open) {
            return;

            
        }
        // otherwise, open and update sprite
        this.open = true;
        this.body.frame = 1;

        events.emit("HERO_PICKS_UP_ITEM", {
            image: resources.images.rod,
            position: this.position
        })

        playSound('blip');

    }

// textbox
    getContent(){
        if (!this.open){
            return {
                // as box is opened
                string: "score! a key!!"
            }
        }
        return {
            // box is already open
            string: "I've been looted!"
        }
    }
}