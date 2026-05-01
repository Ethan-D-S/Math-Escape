import { Vector2 } from "../Vector2";

// helper function that converts grid length numbers (16x16) into raw pixel distance
export const gridCells = n => {
    return n * 16
}

// used in Hero.js, tryMove() to verify non-wall space
export const isSpaceFree = (walls, x, y) => {

    // convert x and y to string format. Should be vector2
    const str = `${x},${y}`;
    //const cell = new Vector2(x,y)
    const isWallPresent = walls.has(str);
    //const isWallPresent = walls.has(cell);

    return !isWallPresent;  // if wall is present, method will return false
}