import { Input } from "./Input";
export class GameLoop {
    // update function and draw function will be passed in
    constructor(update, render) {

        this.lastFrameTime = 0;
        this.accumulatedTime = 0;
        this.timeStep = 1000/60; // 60 FPS

        this.update = update;
        this.render = render;

        this.rafId = null;      // request animation frame ID
        this.isRunning = false;
    }

    mainLoop = (timestamp) => {
        // check if game is running
        if (!this.isRunning) return;

        // timestamp is the time since this loop was last run
        let deltaTime = timestamp - this.lastFrameTime;
        this.lastFrameTime = timestamp;

        // Accumulate all the time since the last frame
        this.accumulatedTime += deltaTime;

        // Fixed time step updates
        // When accumulated time hits threshold, it's time to run the update
        while (this.accumulatedTime >= this.timeStep) {
            //console.log("UPDATE");
            this.update(this.timeStep);     // pass in fixed time step size
            this.accumulatedTime -= this.timeStep;
        }

        //render
        this.render();

        this.rafId = requestAnimationFrame(this.mainLoop); //unique ID saved to rafId

    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.rafId = requestAnimationFrame(this.mainLoop);
        }
    }

    stop() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
        this.isRunning = false;
    }
}