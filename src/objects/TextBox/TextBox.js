import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";

export class TextBox extends GameObject {
    constructor() {
        super({
            position: new Vector2(10, 30)
        })
        this.content = "Hello World Hello World Hello World Hello World weehee"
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
        // change #px to make text larger or smaller
        ctx.font = "10px fontRetroGaming";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = "#hhh";

        const MAX_WIDTH = 185;
        const LINE_HEIGHT = 20;
        const PADDING_LEFT = 10;
        const PADDING_TOP = 70;

        // make array of word segments for cleaner presentation
        let words = this.content.split(" ");
        let line = ""; // string drawn to canvas

        for (let n = 0; n < words.length; n++) {
            let testLine = line + words[n] + " ";
            let metrics = ctx.measureText(testLine); // canvas text feature, how big is text
            let testWidth = metrics.width;

            // if the test line exceeds the max width, and its not the first word:
            if (testWidth > MAX_WIDTH && n > 0) {
                ctx.fillText(line, drawPosX + PADDING_LEFT, drawPosY + PADDING_TOP);
                line = words[n] + " ";      // start line with current word
                drawPosY += LINE_HEIGHT;    // move cursor down
            } else {
                line = testLine;
            }
        }

        ctx.fillText(line, drawPosX+PADDING_LEFT, drawPosY+PADDING_TOP)
        
    }
}