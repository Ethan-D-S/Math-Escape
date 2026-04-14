import { events } from "./Events";
import { GameObject } from "./GameObject";
import { Vector2 } from "./Vector2";

export class Camera extends GameObject {
    constructor(){
        super({});

        // event name, caller, callback
        events.on("HERO_POSITION", this, heroPosition => {
            this.centerPositionOnTarget(heroPosition)
        })
        // subscribe camera to change level event, allows smooth camera transition
        events.on("CHANGE_LEVEL", this, (newMap) => {
            this.centerPositionOnTarget(newMap.heroStartPosition)
        })
    }

    centerPositionOnTarget(pos) {
        // create new cam position based on hero's position
        const personHalf = 8;       // half of hero sprite (for centering camera)
        const canvasWidth = 320;    
        const canvasHeight = 180;
        // get centering point for camera
        const halfWidth = -personHalf + canvasWidth / 2;
        const halfHeight = -personHalf + canvasHeight / 2;
        this.position = new Vector2(
            -pos.x + halfWidth,
            -pos.y + halfHeight,
        )
    }
}