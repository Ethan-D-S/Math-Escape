import './style.css'
import { Vector2 } from './src/Vector2';
import { GameLoop } from './src/GameLoop';
import { Main } from './src/objects/Main/Main';
import { CaveLevel1 } from './src/levels/CaveLevel1';
import { TempleLevel1 } from './src/levels/TempleLevel1';

// Game States: "START" or "PLAYING"
let gameState = "START";

// Linear Interpolation
// Formula: P_new = P_current + (P_target - P_current) * ratio
const lerp = (current, target, ratio) => {
  return current + (target - current) * ratio;
};


window.addEventListener("keydown", (e) => {
  if (gameState === "START" && e.key === "Enter") {
    console.log("Enter pressed! Switching to PLAYING state.");
    gameState = "PLAYING";
  }
  // Toggle Pause (only if we aren't on the Start screen)
  if (e.key === "Escape" && gameState !== "START") {
    if (gameState === "PLAYING") {
      gameState = "PAUSED";
    } else if (gameState === "PAUSED") {
      gameState = "PLAYING";
    }
  }
});

// Get the canvas to draw to
const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");

// Establish root scene
const mainScene = new Main({
  position: new Vector2(0, 0)
})
//mainScene.setLevel(new OutdoorLevel1())
mainScene.setLevel(new TempleLevel1())






// establish update and draw loops
const update = (delta) => {
  mainScene.input?.update();
  // If we are on the start screen, wait for input
  if (gameState === "START") return; 
  if (gameState === "PAUSED") return;
  mainScene.stepEntry(delta, mainScene);
  
};

/*const draw = () => {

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
*/

const draw = () => {
  // clear anything stale from canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (gameState === "START") {
    // background color
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Title Text
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "16px fontRetroGaming"; 
    ctx.fillText("Math ESCAPE", canvas.width / 2, 70);

    // Subtitle
    ctx.font = "8px fontRetroGaming";
    ctx.fillStyle = "#aaaaaa";
    ctx.fillText("ADVENTURE", canvas.width / 2, 90);

    // "Press Start" Prompt
    ctx.fillStyle = "yellow";
    ctx.fillText("PRESS ENTER TO START", canvas.width / 2, 130);

    return; 
  }




  // sky is drawn static, not main scene object
  mainScene.drawBackground(ctx);
  // Save current state (for camera offset)
  ctx.save();
  // SMOOTH CAMERA LOGIC
  if (mainScene.camera && mainScene.hero) {
    // Determine the target (center of the screen)
    // We subtract half the canvas width/height to keep the hero centered
    const targetX = -mainScene.hero.position.x + (canvas.width / 2);
    const targetY = -mainScene.hero.position.y + (canvas.height / 2);

    // Apply Lerp to camera position
    // 0.1 is the 'ratio'. Lower = smoother/slower, Higher = snappier
    mainScene.camera.position.x = lerp(mainScene.camera.position.x, targetX, 0.1);
    mainScene.camera.position.y = lerp(mainScene.camera.position.y, targetY, 0.1);

    ctx.translate(
      mainScene.camera.position.x,
      mainScene.camera.position.y
    );
  }
  // Draw game world objects
  mainScene.drawObjects(ctx);
  ctx.restore();

  // Draw UI or foreground
  mainScene.drawForeground(ctx);
  // PAUSE MENU OVERLAY
  if (gameState === "PAUSED") {
    // Dim the background
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Pause Text
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "16px fontRetroGaming";
    ctx.fillText("PAUSED", canvas.width / 2, 80);

    ctx.font = "8px fontRetroGaming";
    ctx.fillStyle = "#ffff00";
    ctx.fillText("PRESS ESC TO RESUME", canvas.width / 2, 110);
  }
};


// Start Game loop
const gameLoop = new GameLoop(update, draw);
gameLoop.start()
