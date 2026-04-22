import { Vector2 } from "../Vector2";

// helper function that converts grid length numbers (16x16) into raw pixel distance
export const gridCells = n => {
    return n * 16
}

export const isSpaceFree = (walls, x, y) => {

    //convert to string format for lookup
    const cell = new Vector2(x,y); 
    // check if there is a Wall entry for this spot
    const isWallPresent = walls.has(cell);

    return !isWallPresent;
}