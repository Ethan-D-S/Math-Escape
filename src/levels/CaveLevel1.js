import { playMusic } from "../Audio";
import { events } from "../Events";
import { gridCells } from "../helpers/grid";
import { Exit } from "../objects/Exit/exit";
import { Hero } from "../objects/Hero/Hero";
import { Level } from "../objects/Level/Level";
import { Rod } from "../objects/Rod/Rod";
import { resources } from "../Resource";
import { Sprite } from "../Sprite";
import { Vector2 } from "../Vector2";
import { OutdoorLevel1 } from "./OutdoorLevel1";
import { TempleLevel1 } from "./TempleLevel1";


// Level 

const DEFAULT_HERO_POSITION = new Vector2(gridCells(6), gridCells(5))

export class CaveLevel1 extends Level {
    // pass in some params, default to empty object
    constructor(params={}){
        super({});

        this.background = new Sprite({
            resource: resources.images.cave,
            frameSize: new Vector2(320, 180)
        })

        const ground = new Sprite({
            resource: resources.images.caveGround,
            frameSize: new Vector2(320, 180)
        })
        this.addChild(ground)
        this.musicSrc = '/sounds/cold-ambiance.mp3';
        playMusic(this.musicSrc); 

        // exit location, factory function returning a new level
        const exit = new Exit(gridCells(3), gridCells(5), () => new OutdoorLevel1())
        this.addChild(exit);

        const exitToTest = new Exit(gridCells(3), gridCells(4), () => new TempleLevel1())
        this.addChild(exitToTest);

        // spawn hero at hero start (if passed in by level change event), otherwise default
        this.heroStartPosition = params.heroPosition ?? DEFAULT_HERO_POSITION;
        const hero = new Hero(this.heroStartPosition.x, this.heroStartPosition.y)
        this.addChild(hero); // add body to hero

        const rod = new Rod(gridCells(9), gridCells(6))
        this.addChild(rod);


        this.walls = new Set();
        // trying vector 2 in walls set...
        this.walls.add('48,16') // 3,1
        //this.walls.add(gridCells(3), gridCells(1))
        
    }

    ready(){
        // listen for HERO_EXITS signal from exit
        events.on("HERO_EXITS", this, destinationFactory => {
            // destinationFactory() contains the info required by Main spin up the desired level, designated at exit declaration
            events.emit("CHANGE_LEVEL", destinationFactory())
        })
    }
}