import { events } from "./Events";
import { Vector2 } from "./Vector2";

export class GameObject{
    constructor({ position }) {
        this.position = position ?? new Vector2(0, 0);
        this.children = []; // for nesting game objects
        this.parent = null; // top object in tree does not have parent
        this.hasReadyBeenCalled = false;
    }

    // first entry point of the loop, with step delta and root object of the scene for passing down
    stepEntry(delta, root) {
        // call updates on all children
        this.children.forEach((child) => child.stepEntry(delta, root));
        
        // call ready on the first frame for this object
        if (!this.hasReadyBeenCalled) {
            this.hasReadyBeenCalled = true;
            this.ready();
        }

        // call any implemented Step code
        this.step(delta, root);
    }

    // to be called before the first 'step'
    ready(){
        // 
    }


    // called every frame
    step(_delta) {
        // specific code for this in non-base-classes
    }

    draw(ctx, x, y){
        const drawPosX = x + this.position.x;
        const drawPosY = y + this.position.y;

    // parent is drawn before child
        // render images
        this.drawImage(ctx, drawPosX, drawPosY);

        // pass to children
        this.children.forEach((child) => child.draw(ctx, drawPosX, drawPosY));
    }

    drawImage(ctx, drawPosX, drawPosY) {

    }

    // remove from tree
    destroy(){
        // first ensure children are destroyed
        this.children.forEach(child => {
            child.destroy();
        })
        // parent removes this object
        this.parent.removeChild(this)
    }

    addChild(gameObject){
        gameObject.parent = this; // establish caller as parent
        this.children.push(gameObject);
    }

    removeChild(gameObject){
        // unsubscribe target from events
        events.unsubscribe(gameObject);
        // filter out the target
        this.children = this.children.filter(g => {
            return gameObject !== g;
        })
    }
}