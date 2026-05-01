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
        const pixelsX = gridCells(x);
        const pixelsY = gridCells(y);
        const coord = `${pixelsX},${pixelsY}`;    // convert x, y to string
        walls.add(coord);     // add coords to wall Set()
    }

    // give start and endpoints, block line between, include endpoints
    blockEdge(walls, x1, y1, x2, y2) {
        // use blockCell, iterating the x or the y, blocking an edge

        // one must be true
        // if neither x nor y match, line would be diagonal, error
        if (x1 !== x2 && y1 !== y2){
            return;
        }

        // ...

    }

    // give walls set and opposite corners, block whole area by iteratively adding to walls
    blockRectangle(walls, x1, y1, x2, y2) {
        // use blockCell, iterate from start y to end y, then across from start x to end x?
        
        // ...
    
    }



    

}