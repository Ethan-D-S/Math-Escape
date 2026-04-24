import { events } from "../Events";
import { gridCells } from "../helpers/grid";
import { Exit } from "../objects/Exit/exit";
import { Hero } from "../objects/Hero/Hero";
import { Level } from "../objects/Level/Level";
import { Rod } from "../objects/Rod/Rod";
import { resources } from "../Resource";
import { Sprite } from "../Sprite";
import { Vector2 } from "../Vector2";
import { CaveLevel1 } from "./CaveLevel1";


const DEFAULT_HERO_POSITION = new Vector2(gridCells(6), gridCells(4))

export class OutdoorLevel1 extends Level {
    constructor(params={}) {
        super({});
        this.background = new Sprite({
            resource: resources.images.sky,
            frameSize: new Vector2(320, 180)
        })
        
        const groundSprite = new Sprite({
            resource: resources.images.ground,
            frameSize: new Vector2(320, 180)
        })
        this.addChild(groundSprite);
          
        const exit = new Exit(gridCells(6), gridCells(3), () => new CaveLevel1({
            heroPosition: new Vector2(gridCells(3), gridCells(6))
        }))
        this.addChild(exit);

        const rod = new Rod(gridCells(7), gridCells(6))
        this.addChild(rod);
        
        // spawn hero at hero start (if passed in by level change event), otherwise default        
        this.heroStartPosition = params.heroPosition ?? DEFAULT_HERO_POSITION;
        const hero = new Hero(this.heroStartPosition.x, this.heroStartPosition.y)
        this.addChild(hero); // add body to hero

        // Sets: contain only unique elements, in insertion order. No indexing
        this.walls = new Set();

        // these values are manually placed based on image
        this.walls.add('64,48'); // tree
        let square = new Vector2(gridCells(4), gridCells(4))
        //this.walls.add(gridCells(4), gridCells(4)); // squares
        this.walls.add('64,80');
        this.walls.add('80,64');
        this.walls.add('80,80');

        this.walls.add('112,80'); // water
        this.walls.add('128,80');
        this.walls.add('144,80');
        this.walls.add('160,80');
    }

    // listen for exit signal to change level
    ready(){
        events.on("HERO_EXITS", this, destinationFactory => {
            events.emit("CHANGE_LEVEL", destinationFactory())
        })
    }
}

