import { Animations } from "../../Animations.js";
import { events } from "../../Events.js";
import { FrameIndexPattern } from "../../FrameIndexPattern.js";
import { GameObject } from "../../GameObject.js";
import { gridCells, isSpaceFree } from "../../helpers/grid.js";
import { moveTowards } from "../../helpers/move_towards.js";
import { DOWN, LEFT, RIGHT, UP } from "../../Input.js";
import { resources } from "../../Resource.js";
import { Sprite } from "../../Sprite.js";
import { Vector2 } from "../../Vector2.js";
import { PICK_UP_DOWN, STAND_DOWN, STAND_LEFT, STAND_RIGHT, STAND_UP, WALK_DOWN, WALK_LEFT, WALK_RIGHT, WALK_UP } from "./heroAnimations.js";


export class Hero extends GameObject {
    constructor(x, y){
        super({
            position: new Vector2(x, y)
        });

        const shadow = new Sprite({
          resource: resources.images.shadow,
          frameSize: new Vector2(32, 32),
          position: new Vector2(-8, -19),
        })
        
        this.addChild(shadow);  // draw before body, so hero will overlap the shadow
        this.body = new Sprite({
            
            resource: resources.images.hero,
            frameSize: new Vector2(32,32),
            hFrames: 3,
            vFrames: 8,
            frame: 1,
            position: new Vector2(-8, -20), // relative position
            // animations config
            animations: new Animations({
              walkDown: new FrameIndexPattern(WALK_DOWN),
              walkUp: new FrameIndexPattern(WALK_UP),
              walkLeft: new FrameIndexPattern(WALK_LEFT),
              walkRight: new FrameIndexPattern(WALK_RIGHT),
          
              standDown: new FrameIndexPattern(STAND_DOWN),
              standUp: new FrameIndexPattern(STAND_UP),
              standLeft: new FrameIndexPattern(STAND_LEFT),
              standRight: new FrameIndexPattern(STAND_RIGHT),
              
              pickUpDown: new FrameIndexPattern(PICK_UP_DOWN),
            })
          })
          this.addChild(this.body);

        // default facing direction: down
        this.facingDirection = DOWN;
        this.destinationPosition = this.position.duplicate(); // stay put by default
        this.itemPickupTime = 0;
        this.itemPickupShell = null; // little item image to hold above head
        this.isLocked = false;  // if true, hero can't move. for use when text boxes are active

        // react to picking up an item
        events.on("HERO_PICKS_UP_ITEM", this, data => {
          this.onPickUpItem(data)
        })
    }
    
    ready() {
      // locks hero movement when text starts
      events.on("START_TEXT_BOX", this, ()=> {
        this.isLocked = true;
      })
      events.on("END_TEXT_BOX", this, ()=> {
        this.isLocked = false;
      })
    }

    step(delta, root){

      // if hero is locked, don't do anything on step
      if (this.isLocked) {
        return;
      }

      // while in hero pickup time, no movement allowed
      if (this.itemPickupTime > 0){
        this.workOnItemPickup(delta);
        return;
      }

      // check for input
      const input = root.input;
      if (input?.getActionJustPressed("Space")){

        // look for object at next space in facing direction
        const objAtPosition = this.parent.children.find(child => {
          return child.position.matches(this.position.toNeighbor(this.facingDirection))
        })
        if (objAtPosition){
          // emit request from object targeted
          events.emit("HERO_REQUESTS_ACTION", objAtPosition);
        }
      }

      // params: obj moving, location to move to, speed
      const distance = moveTowards(this, this.destinationPosition, 1);
      const hasArrived = distance <= 1; // flag for arrival, allow wiggle room of 1

      if (hasArrived){
          this.tryMove(root)
      }

      this.tryEmitPosition()
    }

    // constantly emit position on each time step, this allows exit and others
    // in the tree to track the hero's pos.
    tryEmitPosition(){
      // if hero has not moved, don't bother emitting event signals
      if(this.lastX === this.position.x && this.lastY === this.position.y){
        return;
      }
      this.lastX = this.position.x;
      this.lastY = this.position.y;
      events.emit("HERO_POSITION", this.position)
    }

    tryMove(root) {
        const {input} = root;

        // if there is no input direction, stand in appropriate dir
        if (!input.direction){
          
          if (this.facingDirection === LEFT) { this.body.animations.play("standLeft")};
          if (this.facingDirection === RIGHT) { this.body.animations.play("standRight")};
          if (this.facingDirection === UP) { this.body.animations.play("standUp")};
          if (this.facingDirection === DOWN) { this.body.animations.play("standDown")};
          
          // exit tryMove
          return;
        }
      
        let nextX = this.destinationPosition.x;
        let nextY = this.destinationPosition.y;
        const gridSize = gridCells(1);
      
        // these push out hero's destination position by 1 when keys are pressed
        if (input.direction === DOWN) {
          nextY += gridSize;
          this.body.animations.play("walkDown");
        }
        if (input.direction === UP) {
          nextY -= gridSize;
          this.body.animations.play("walkUp");
        }
        if (input.direction === LEFT) {
          nextX -= gridSize;
          this.body.animations.play("walkLeft");
        }
        if (input.direction === RIGHT) {
          nextX += gridSize;
          this.body.animations.play("walkRight");
        }
        this.facingDirection = input.direction ?? this.facingDirection;
      
        // Check if space is free
        // check walls set from level, 
        if (isSpaceFree(root.level.walls, nextX, nextY)){
          this.destinationPosition.x = nextX;
          this.destinationPosition.y = nextY;
        }
      }
    
    // item pickup
    onPickUpItem({image, position}) {

      // start pickup animation
      this.itemPickupTime = 1000; // ms

      // shows "shell" of item being picked up for animation
      this.itemPickupShell = new GameObject({});
      this.itemPickupShell.addChild(new Sprite({
        resource: image,
        position: new Vector2(0, -18) // 0 x pixels relative to parent, 18 y pixels up
      }))
      this.addChild(this.itemPickupShell);

    }

// this would be better abstracted to a state machine with more interactions
    workOnItemPickup(delta) {
      this.itemPickupTime -= delta;
      this.body.animations.play("pickUpDown")

      // remove overhead item
      if (this.itemPickupTime <= 0) {
        this.itemPickupShell.destroy();
      }
    }
}