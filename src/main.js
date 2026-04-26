import './style.css'
import { resources } from "./resource";
import {Sprite} from "./Sprite.js";
import {Vector2} from "./Vector2.js";
import { GameLoop } from './GameLoop.js';
import { Input } from './Input.js';
import { gridCells, isSpaceFree } from './helpers/grid.js';
import { moveTowards } from './helpers/moveTowards.js';
import { walls } from './levels/level1.js';
import { FrameIndexPattern } from './Frameindexpattern.js';
import { Animations } from './Animations.js';
import { WALK_UP } from './objects/Hero/heroAnimations.js';
import { WALK_DOWN } from './objects/Hero/heroAnimations.js';
import { WALK_LEFT } from './objects/Hero/heroAnimations.js';
import { WALK_RIGHT } from './objects/Hero/heroAnimations.js';
import { STAND_DOWN } from './objects/Hero/heroAnimations.js';
import { STAND_LEFT } from './objects/Hero/heroAnimations.js';
import { STAND_RIGHT } from './objects/Hero/heroAnimations.js';
import { STAND_UP } from './objects/Hero/heroAnimations.js';
import { GameObject } from './GameObject.js';
import { Hero } from './objects/Hero/Hero.js';
import { events } from './Events.js';
import { Camera } from './camera.js';
import { Rod } from './objects/Rod/Rod.js';
import { MathPuzzle } from './MathPuzzle.js';

const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");

const mainScene = new GameObject({
  position: new Vector2(0,0)
})

mainScene.mathPuzzle = new MathPuzzle(() => {
  console.log("Puzzle solved!");
});

const skySprite = new Sprite({
    resource: resources.images.sky,
    frameSize: new Vector2(320,180)
})


const groundSprite = new Sprite({
    resource: resources.images.ground,
    frameSize: new Vector2(320,180)
})

mainScene.addChild(groundSprite);
const hero = new Hero(gridCells(6) ,gridCells(5))
mainScene.addChild(hero);

mainScene.input = new Input();

const update = (delta) => {
  if (mainScene.mathPuzzle.active) return;
  mainScene.stepEntry(delta, mainScene)
};

const camera = new Camera()
mainScene.addChild(camera);

const rod = new Rod(gridCells(7), gridCells(6))
mainScene.addChild(rod);

const draw = () => {
  ctx.clearRect(0,0, canvas.clientWidth, canvas.height);

  skySprite.drawImage(ctx, 0, 0)

  ctx.save();

  // Move world
  ctx.translate(camera.position.x, camera.position.y);

  // Draw world objects
  mainScene.draw(ctx, 0, 0);

  ctx.restore();

  // Draw puzzle ON TOP (UI layer)
  mainScene.mathPuzzle.draw(ctx, canvas);

  this.children.forEach(child => {
  child.draw(ctx);
});
}

// Start the game!
const gameLoop = new GameLoop(update, draw);
gameLoop.start();

window.addEventListener("keydown", (e) => {
  if (mainScene.mathPuzzle.active) {
    mainScene.mathPuzzle.handleKey(e.key);
  }
});

mainScene.MathPuzzle.generate();


