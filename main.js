import './style.css'
import { Vector2 } from './src/Vector2';
import { GameLoop } from './src/GameLoop';
import { Main } from './src/objects/Main/Main';
import { CaveLevel1 } from './src/levels/CaveLevel1';
import { TempleLevel1 } from './src/levels/TempleLevel1';
import { MeadowLevel1 } from './src/levels/MeadowLevel1';

// Get the canvas to draw to
const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");


// main logic wrapped in startGame method, which activates when player clicks
const startGame = () => {
  // Establish root scene
  const mainScene = new Main({
    position: new Vector2(0,0)
  })
  //mainScene.setLevel(new OutdoorLevel1())
  mainScene.setLevel(new MeadowLevel1)




  // establish update and draw loops
  const update = (delta) => {
    mainScene.stepEntry(delta, mainScene);
    // refresh key input every frame
    mainScene.input?.update();  // this allows game objects to check for key presses
  };
  const draw = () => {

    // clear anything stale from canvas
    ctx.clearRect(0,0, canvas.clientWidth, canvas.height);

    // sky is drawn static, not main scene object
    mainScene.drawBackground(ctx);

    // Save current state (for camera offset)
    ctx.save();

    // offset by camera position
    if (mainScene.camera){
      ctx.translate(mainScene.camera.position.x, mainScene.camera.position.y);
    }

    // draw objects in the camera mounted scene
    mainScene.drawObjects(ctx);

    // restore canvas to original state
    ctx.restore();

    // draw anything above game world
    mainScene.drawForeground(ctx);
  }
  // Start Game loop
  const gameLoop = new GameLoop(update, draw);
  gameLoop.start();
}

document.getElementById("start-screen").addEventListener("click", () => {
  document.getElementById("start-screen").style.display = "none";
  startGame();
}, {once: true});

