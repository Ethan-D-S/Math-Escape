import { playMusic } from "../Audio";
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




const DEFAULT_HERO_POSITION = new Vector2(gridCells(2), gridCells(9))

export class MeadowLevel1 extends Level {
    constructor(params={}) {
        super({});
        this.background = new Sprite({
            resource: resources.images.sky,
            frameSize: new Vector2(320, 180)
        })
        
        const groundSprite = new Sprite({
            resource: resources.images.meadowGround1,
            frameSize: new Vector2(320, 180)
        })
        this.addChild(groundSprite);
        
        this.musicSrc = '/sounds/main-music.mp3';
        playMusic(this.musicSrc); 

        // place objects
        const exitToCave = new Exit(gridCells(1), gridCells(9), () => new CaveLevel1())
        this.addChild(exitToCave);

        const rod = new Rod(gridCells(10), gridCells(3))
        this.addChild(rod);


        // layer hero on the level last
        // spawn hero at hero start (if passed in by level change event), otherwise default        
        this.heroStartPosition = params.heroPosition ?? DEFAULT_HERO_POSITION;
        const hero = new Hero(this.heroStartPosition.x, this.heroStartPosition.y)
        this.addChild(hero); // add body to hero

        this.walls = new Set();

    }

    // listen for exit signal to change level
    ready(){
        events.on("HERO_EXITS", this, destinationFactory => {
            events.emit("CHANGE_LEVEL", destinationFactory())
        })
    }
}