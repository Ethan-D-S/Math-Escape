import { GameObject } from "../../GameObject";
import { gridCells } from "../../helpers/grid";

// this is the base class for individual level classes. 
export class Level extends GameObject{
    constructor() {
        super({

        });
        this.background = null;
        // could move walls and foreground here
    }
    
    // These methods will be used to populate walls Set() in each level
    // intended to be called from the specific level

    blockCell (walls, x, y) {
        // adds x,y to the walls set, blocking it off
        const pixelsX = gridCells(x); // convert x and y input into pixel count
        const pixelsY = gridCells(y);
        const coord = `${pixelsX},${pixelsY}`;    // convert x, y to string
        walls.add(coord);                         // add coords to wall Set()
    }

    // give start and endpoints, block line between, include endpoints
    blockEdge(walls, x1, y1, x2, y2) {
        // use blockCell, iterating the x or the y, blocking an edge

        // one must be true
        // if neither x nor y match, line would be diagonal, error
        if (x1 !== x2 && y1 !== y2){
            console.log("ERROR: blockEdge() called for diagonal");
            return;
        }

        // could use Math.min to reduce cases like in blockRectangle()

        // case 1: x2 > x1, line goes right
        if (x2 > x1){
            for (let n = x1; n <= x2; n++){
                this.blockCell(walls, n, y1)
            }
        }
        // case 2: x1 > x2, line goes left
        if (x1 > x2){
            for (let n = x1; n >= x2; n--){
                this.blockCell(walls, n, y1)
            }
        }
        // case 3: y2 > y1, line goes down
        if (y2 > y1){
            for (let n = y1; n <= y2; n++){
                this.blockCell(walls, x1, n)
            }
        }
        // case 4: y1 > y2, line goes up
        if (y1 > y2){
            for (let n = y1; n >= y2; n--){
                this.blockCell(walls, x1, n)
            }
        }

    }

    // give walls set and opposite corners, block whole area by iteratively adding to walls
    blockRectangle(walls, x1, y1, x2, y2) {
        
        const startY = Math.min(y1, y2);
        const endY = Math.max(y1, y2);
        
        // block layers for each y value from x to x
        for (let n = startY; n <= endY; n++) {
            this.blockEdge(walls, x1, n, x2, n);
        }
}



    

}