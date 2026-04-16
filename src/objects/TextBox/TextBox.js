import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";

export class TextBox extends GameObject {
    constructor() {
        super({
            position: new Vector2(10, 30)
        })
        this.content = "Hello World"
        this.backdrop = new Sprite({
            resource: resources.images.textBox,
            // should be 256x64, played with for fun w/ custom text box
            frameSize: new Vector2(185,185)
        })
    }

    drawImage(ctx, drawPosX, drawPosY){
        // draw backdrop, in this case textBox
        this.backdrop.drawImage(ctx, drawPosX, drawPosY)

        // Draw text
        ctx.font = "16px fontRetroGaming";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = "#hhh";

        const MAX_WIDTH = 250;
        const LINE_HEIGHT = 20;
        const PADDING_LEFT = 10;
        const PADDING_TOP = 70;

        ctx.fillText(this.content, drawPosX+PADDING_LEFT, drawPosY+PADDING_TOP)
        
    }
}