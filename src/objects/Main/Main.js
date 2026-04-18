import { Camera } from "../../Camera";
import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { Input } from "../../Input";
import { Inventory } from "../Inventory/Inventory";
import { TextBox } from "../TextBox/TextBox";

// Main (with an M) is a manager object for game.
export class Main extends GameObject {
    constructor(){
        super({});
        this.level = null;
        this.input = new Input()
        this.camera = new Camera()
        this.inventory = new Inventory()
        this.textbox = new TextBox("Hello")
    }

    ready(){
        // whenever anything in the tree fires this event, a new level will load. (Exit, died, passage, etc,.)
        events.on("CHANGE_LEVEL", this, newLevelInstance => {
            this.setLevel(newLevelInstance) // causes new level to be mounted, old will be destroyed
        })

        events.on("HERO_REQUESTS_ACTION")
    }

    setLevel(newLevelInstance){
        if (this.level){
            this.level.destroy();
        } 
        this.level = newLevelInstance;
        this.addChild(this.level);

    }

    drawBackground(ctx){
        this.level?.background.drawImage(ctx,0,0);
    }

    // foreground elements drawn here
    drawForeground(ctx){
        this.inventory.draw(ctx, this.inventory.position.x, this.inventory.position.y);
        //manual draw textbox, comment out to make it go away
        this.textbox.draw(ctx, 0, 0);
    }
}