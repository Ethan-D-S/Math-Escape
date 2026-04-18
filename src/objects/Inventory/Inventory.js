import { events } from "../../Events";
import { GameObject } from "../../GameObject";
import { resources } from "../../Resource";
import { Sprite } from "../../Sprite";
import { Vector2 } from "../../Vector2";

export class Inventory extends GameObject {
    constructor() {
        super({
            // top left of screen
            position: new Vector2(0, 1)
        });

        // HUD layer
        this.drawLayer = "HUD";

        // list of items w/ id
        this.nextId = 0;
        // starting with 2 items for testing purposes
        this.items = [
            // TODO: probably should seed item ids with large random numbers, so that collisions are minimized
            {
                id: -1,
                image: resources.images.rod
            },
            {
                id: -2,
                image: resources.images.rod
            }
        ]

        // inventory reacts to hero picking up an item
        events.on("HERO_PICKS_UP_ITEM", this, data => {
            // show on screen
            this.nextId += 1;
            this.items.push({
                id: this.nextId,
                image: resources.images.rod // TODO: this will need to change with more images, should probably come from data
            })
            this.renderInventory();
        })
        // test remove from inventory with item timeout
        // setTimeout(() => {
        //     this.removeFromInventory(-2)
        // }, 2000)

        // draw initial state
        this.renderInventory();
    }

    // add child sprite for each inventory item
    renderInventory() {

        // remove stale UI images
        this.children.forEach(child => child.destroy())

        // draw fresh from latest list version 
        this.items.forEach((item, index) => {
            const sprite = new Sprite({
                resource: item.image, // pull resource from item
                position: new Vector2(index*12, 0)  // placement of items in a line, spacing determined by index * c
            })
            this.addChild(sprite)
        })

    }

    removeFromInventory(id) {
        this.items = this.items.filter(item => item.id !== id) // items without target id will pass
        this.renderInventory();
    }

}