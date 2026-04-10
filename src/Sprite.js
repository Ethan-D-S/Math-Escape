import { GameObject } from './GameObject';
import { Vector2 } from './Vector2';

// Utility Class for showing entities in game


export class Sprite extends GameObject{
    constructor({
        resource,   // image to draw
        frameSize,  // size of the crop of the image

        // which frame to draw
        hFrames,    // horizontal # frames in sheet
        vFrames,    // vertical # frames in sheet
        frame,      // which frame we want to show in grid of frames
        scale,      // default 1
        position,   // where to draw it
        animations,
    }) {
        super({});
        this.resource = resource;
        this.frameSize = frameSize ?? new Vector2(16,16); //default frame size of 16 x 16
        this.hFrames = hFrames ?? 1;
        this.vFrames = vFrames ?? 1;
        this.frame = frame ?? 0;
        this.frameMap = new Map(); // map will keep frames form grid
        this.scale = scale ?? 1;
        this.position = position ?? new Vector2(0,0);  // whatever we pass in
        this.animations = animations ?? null;
        this.buildFrameMap();
    }

    // produces map of frames
    buildFrameMap(){
        let frameCount = 0;
        for (let v=0; v<this.vFrames; v++){
            for (let h=0; h<this.hFrames; h++){
                this.frameMap.set(
                    frameCount,
                    // this allows different shapes of tile sheets
                    new Vector2(this.frameSize.x * h, this.frameSize.y * v)
                )
                //console.log("frame", h, v)
                frameCount++;
            }
        }
    }

    step(delta) {
        if (!this.animations){
            return;
        }
        this.animations.step(delta);
        this.frame = this.animations.frame;
    }

    drawImage(ctx, x, y) {
        if (!this.resource.isLoaded){
            return;
        }

        // Find correct sprite sheet frame
        let frameCoordX = 0;
        let frameCoordY = 0;
        const frame = this.frameMap.get(this.frame);
        if(frame){
            frameCoordX = frame.x;
            frameCoordY = frame.y;
        }

        const frameSizeX = this.frameSize.x;
        const frameSizeY = this.frameSize.y;

        ctx.drawImage(
            this.resource.image,
            frameCoordX,
            frameCoordY, // Top Y corner of frame
            frameSizeX,  // how much (X) to crop from the sprite sheet
            frameSizeY,  // how much (Y) to crop from the sprite sheet
            x,  // where to place this on canvas tag X (0)
            y,  // where to place this on canvas tag Y (0)
            frameSizeX * this.scale,    // scaling value (X)
            frameSizeY * this.scale,    // scaling value (Y)
        );
    }


}

