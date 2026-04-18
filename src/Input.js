export const LEFT = "LEFT"
export const RIGHT = "RIGHT"
export const UP = "UP"
export const DOWN = "DOWN"

export class Input {
    constructor() {

        this.heldDirections = [];
        this.keys = {};
        this.lastKeys = {};

        // param (e) for keyboard event
        document.addEventListener("keydown", (e) => {

            this.keys[e.code] = true;

            if (e.code === "ArrowUp" || e.code === "KeyW") {
                this.onArrowPressed(UP);
            }
            if (e.code === "ArrowDown" || e.code === "KeyS") {
                this.onArrowPressed(DOWN);
            }
            if (e.code === "ArrowLeft" || e.code === "KeyA") {
                this.onArrowPressed(LEFT);
            }
            if (e.code === "ArrowRight" || e.code === "KeyD") {
                this.onArrowPressed(RIGHT);
            }
        })

        document.addEventListener("keyup", (e) => {

            this.keys[e.code] = false;

            if (e.code === "ArrowUp" || e.code === "KeyW") {
                this.onArrowReleased(UP);
            }
            if (e.code === "ArrowDown" || e.code === "KeyS") {
                this.onArrowReleased(DOWN);
            }
            if (e.code === "ArrowLeft" || e.code === "KeyA") {
                this.onArrowReleased(LEFT);
            }
            if (e.code === "ArrowRight" || e.code === "KeyD") {
                this.onArrowReleased(RIGHT);
            }
        })
    }

    get direction(){
        return this.heldDirections[0];
    }

    // called every frame:
    update() {
        // copy of current keys
        this.lastKeys = {...this.keys};
    }

    // check if key is just pressed, used by objects to check if keys entry is new
    getActionJustPressed(keyCode) {
        let justPressed = false;
        // if keyCode is in keys but is NOT in lastKeys, it is just pressed
        if (this.keys[keyCode] && !this.lastKeys[keyCode]) {
            justPressed = true;
        }
        return justPressed;
    }


    onArrowPressed(direction){
        // add this arrow to the queue if it's new
        if (this.heldDirections.indexOf(direction) === -1) {
            this.heldDirections.unshift(direction);
        }
    }

    onArrowReleased(direction){
        const index = this.heldDirections.indexOf(direction);
        if (index === -1) {
            return;
        }
        // Remove this key from the list
        this.heldDirections.splice(index, 1);
    }
}