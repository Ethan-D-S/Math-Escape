class Resources{
    constructor() {
        // fill with assets for game to use. For an image to be loaded, it must be in here.
        // should be replaced with an OOP approach
        this.toLoad = {

            // dev grid
            grid: "/sprites/grid.png",

            sky: "/sprites/sky.png",
            ground: "/sprites/ground.png",
            hero: "/sprites/hero-sheet.png",
            shadow: "/sprites/shadow.png",
            rod: "/sprites/key.png",

            cave: "/sprites/cave.png",
            caveGround: "/sprites/cave-ground.png",
            exit: "/sprites/exit.png",

            templeGround1: "/sprites/temple-ground1.png",
            templeBackGround: "/sprites/temple-background.png",

            myceliumGround1: "/sprites/mycelium_ground.png",
            myceliumBackground: "/sprites/mycelium_background.png",

            meadowGround1: "/sprites/meadow-ground.png",

            // placeholder text box and tutorial box
            tutorialBox: "/sprites/TutorialBox.png",
            textBox: "/sprites/text-box.png",
            font: "/fonts/Retro Gaming.ttf",
            // sprite font
            fontWhite: "/sprites/sprite-font-white.png",

            // interact-able objects
            chest: "/sprites/treasure-chest.png",
            door: "/sprites/door.png",
        };
        
        //bucket to keep images
        this.images = {};

        // load each image listed above
        Object.keys(this.toLoad).forEach(key => {
            const img = new Image();
            img.src = this.toLoad[key];
            this.images[key] = {
                image: img,
                isLoaded: false
            }
            img.onload = () => {
                console.log(`${key} loaded`);
                this.images[key].isLoaded = true;
            }
            img.onerror = () => {
                console.log(`${key} failed to load: ${this.toLoad[key]}`);
            }
        })
    }
}

// create one instance of resources for the whole app to use
export const resources = new Resources();