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
import { CaveLevel1 } from "./CaveLevel1";


const DEFAULT_HERO_POSITION = new Vector2(gridCells(17), gridCells(6))

export class TempleLevel1 extends Level {
    constructor(params={}) {
        super({});
        this.background = new Sprite({
            resource: resources.images.templeBackGround,
            frameSize: new Vector2(320, 180)
        })
        
        const groundSprite = new Sprite({
            resource: resources.images.templeGround1,
            frameSize: new Vector2(320, 180)
        })
        this.addChild(groundSprite);
          
        // place objects
        const exit = new Exit(gridCells(18), gridCells(6))
        this.addChild(exit);

        const chest = new Chest(gridCells(1), gridCells(5))
        this.addChild(chest);

        const door1 = new Door(gridCells(18), gridCells(4))
        this.addChild(door1);

        // layer hero on the level last
        // spawn hero at hero start (if passed in by level change event), otherwise default        
        this.heroStartPosition = params.heroPosition ?? DEFAULT_HERO_POSITION;
        const hero = new Hero(this.heroStartPosition.x, this.heroStartPosition.y)
        this.addChild(hero); // add body to hero

        this.walls = new Set();

        // // these values are manually placed based on image

        this.walls.add((gridCells(1), gridCells(5)));
        // this.walls.add('64,80');
        // this.walls.add('80,64');
        // this.walls.add('80,80');

        // this.walls.add('112,80'); // water
        // this.walls.add('128,80');
        // this.walls.add('144,80');
        // this.walls.add('160,80');
    }

    // listen for exit signal to change level
    ready(){
        events.on("HERO_EXITS", this, () => {
            // change to CaveLevel1
            events.emit("CHANGE_LEVEL", new CaveLevel1({
                heroPosition: new Vector2(gridCells(3), gridCells(6))

            }))
        })
    }
}