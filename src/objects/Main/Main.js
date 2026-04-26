import { Camera } from "../../Camera";
import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { Input } from "../../Input";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";
import { Inventory } from "../Inventory/Inventory";
import { TextBox } from "../TextBox/TextBox";

// Main (with an M) is a manager object for game.
export class Main extends GameObject {
    constructor(){
        super({});
        // objects need to be added here to be in the draw() and delta time update() flow
        this.level = null;
        this.input = new Input()
        this.camera = new Camera()

        // GRID OVERLAY: TOGGLE HERE
        this.showGrid = false;
    }

    ready(){

        const inventory = new Inventory()
        this.addChild(inventory);



        // whenever anything in the tree fires this event, a new level will load. (Exit, died, passage, etc,.)
        events.on("CHANGE_LEVEL", this, newLevelInstance => {
            this.setLevel(newLevelInstance) // causes new level to be mounted, old will be destroyed
        })

        // Text Box handler on HERO_REQUESTS_ACTION
        events.on("HERO_REQUESTS_ACTION", this, (withObject) => {

            if (typeof withObject.getContent === "function") {

                // get target object's content (like a string)
                const content = withObject.getContent();
                const textbox = new TextBox({
                    // portrait here potentially
                    string: content.string
                });
                this.addChild(textbox);
                events.emit("START_TEXT_BOX");
                
                // listener for ending text box
                // endingSub is the events id created when END_TEXT_BOX subscription begins
                const endingSub = events.on("END_TEXT_BOX", this, () => {
                    textbox.destroy();
                    // remove events callback
                    events.off(endingSub)
                })
            }
        })
    }

    // Main handling of level changes
    setLevel(newLevelInstance) {
        // destroy level, move to new instance
        if (this.level) {
            this.level.destroy();
        }
        this.level = newLevelInstance;
        this.addChild(this.level);

        // draw grid overlay for dev purposes, added to level to ensure anchoring
        this.gridOverlay = new Sprite({
            resource: resources.images.grid,
            frameSize: new Vector2(320, 180)
        })
        if (this.level && this.showGrid) {
            this.level.addChild(this.gridOverlay);
        }        // draw grid overlay for dev purposes, added to level to ensure anchoring
        this.gridOverlay = new Sprite({
            resource: resources.images.grid,
            frameSize: new Vector2(320, 180)
        })
        if (this.level && this.showGrid) {
            this.level.addChild(this.gridOverlay);
        }
    }

    drawBackground(ctx){
        this.level?.background.drawImage(ctx,0,0);
    }

    // draw non-hud elements
    drawObjects(ctx){
        this.children.forEach(child => {
            if (child.drawLayer !== "HUD") {
                child.draw(ctx, 0, 0);
            }
        })
    }

    // foreground elements drawn here
    drawForeground(ctx){
        // while drawing children, go by layers
        this.children.forEach(child => {
            if (child.drawLayer === "HUD") {
                child.draw(ctx, 0, 0);
            }
        })
    }
}