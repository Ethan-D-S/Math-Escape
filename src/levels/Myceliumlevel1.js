import { events } from "../Events";
import { gridCells } from "../helpers/grid";
import { Chest } from "../objects/Chest/chest";
import { Door } from "../objects/Door/Door";
import { Exit } from "../objects/Exit/exit";
import { Hero } from "../objects/Hero/Hero";
import { Level } from "../objects/Level/Level";
import { Rod } from "../objects/Rod/Rod";
import { resources } from "../Resource";
import { Sprite } from "../Sprite";
import { Vector2 } from "../Vector2";
import { TempleLevel1 } from "./TempleLevel1";


const DEFAULT_HERO_POSITION = new Vector2(gridCells(17), gridCells(6))

export class MyceliumLevel1 extends Level {
    constructor(params={}) {
        super({});
        this.background = new Sprite({
            resource: resources.images.myceliumBackground,
            frameSize: new Vector2(320, 180)
        })
        
        const groundSprite = new Sprite({
            resource: resources.images.myceliumGround1,
            frameSize: new Vector2(320, 180)
        })
        this.addChild(groundSprite);
          
        // place objects
        const chest1 = new Chest(gridCells(8), gridCells(4))
        this.addChild(chest1);
        

        // to temple
        const exitToTemple = new Exit(gridCells(2), gridCells(4), () => new TempleLevel1())
        this.addChild(exitToTemple);

        // layer hero on the level last
        // spawn hero at hero start (if passed in by level change event), otherwise default        
        this.heroStartPosition = params.heroPosition ?? DEFAULT_HERO_POSITION;
        const hero = new Hero(this.heroStartPosition.x, this.heroStartPosition.y)
        this.addChild(hero); // add body to hero

        this.walls = new Set();

        // // these values are manually placed based on image

        this.walls.add((gridCells(1), gridCells(5)));

    }

    // listen for exit signal to change level
    ready(){
        // listen for HERO_EXITS signal from exit
        events.on("HERO_EXITS", this, destinationFactory => {
            // destinationFactory() contains the info required by Main spin up the desired level, designated at exit declaration
            events.emit("CHANGE_LEVEL", destinationFactory())
        })
    }
}