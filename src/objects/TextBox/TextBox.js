import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";

export class TextBox extends GameObject {
    // accept content
    constructor(config={}) {
        super({
            // change where the text box appears on screen
            position: new Vector2(32, 112)
        });

        this.drawLayer = "HUD";
        this.content = config.string ?? "Default Text";
        this.backdrop = new Sprite({
            // Sprite image
            resource: resources.images.textBox,
            // Sprite size: should be 256x64 for def text box, 185x185 for tutorialbox
            frameSize: new Vector2(256,64)
        })
    }

    step(delta, root){
        // listen for user input
        const input = root.input;
        if (input?.getActionJustPressed("Space")){
            // destroy textbox
            events.emit("END_TEXT_BOX");
        }
    }

    drawImage(ctx, drawPosX, drawPosY){
        // draw backdrop, in this case textBox
        this.backdrop.drawImage(ctx, drawPosX, drawPosY)

        // Draw text
        // change #px to make text larger or smaller
        ctx.font = "10px fontRetroGaming";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = "#fff"; // color of font, hhh for black

        // text string dimensions
        const MAX_WIDTH = 250;
        const LINE_HEIGHT = 20;
        // padding for text string
        const PADDING_LEFT = 10;
        const PADDING_TOP = 10;

        // TEXT WRAPPING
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
        
        // step(delta, root) {
        //     const input = root.input;
        //     if (input?.getActionJustPressed("Space")) {
        //         // maybe show next page of text? use index of pages
            
        //         events.emit("END_TEXT_BOX");
        //     }
        // }

    }
}