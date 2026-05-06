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
import { MyceliumLevel1 } from "./Myceliumlevel1";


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
        
        this.musicSrc = '/sounds/main-music.mp3';
        playMusic(this.musicSrc); 

        // place objects
        const exitToCave = new Exit(gridCells(18), gridCells(6), () => new CaveLevel1())
        this.addChild(exitToCave);

        const exitToMycelium = new Exit(gridCells(9), gridCells(4), () => new MyceliumLevel1())
        this.addChild(exitToMycelium)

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

        this.blockCell(this.walls, 4, 3)
        this.blockEdge(this.walls, 0,0, 13,0)
        this.blockEdge(this.walls, 13,8, 0,8)
        this.blockEdge(this.walls, 0,0, 0,8)
        this.blockEdge(this.walls, 13,2, 19,2)
        this.blockEdge(this.walls, 13,7, 18,7)
        this.blockEdge(this.walls, 19,2, 19,7)

        this.blockRectangle(this.walls, 4,3, 8,5)

    }

    // listen for exit signal to change level
    ready(){
        events.on("HERO_EXITS", this, destinationFactory => {
            events.emit("CHANGE_LEVEL", destinationFactory())
        })
    }
}