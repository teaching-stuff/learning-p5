import p5 from "p5";
import { iceland } from "./iceland";
import { intractiveSun } from "./intractiveSum";
import { racingCaterpiller, startRace } from "./racingCaterpiller";
import { flowerPower, intractiveFlower, mousePressed } from "./intractiveFlower";
let flowers = ["Rose", "Daisy", "Tulip"]
const sketch = (p: p5) => {
  // create a canvas 600 pixels wide 
  // and 400 pixels high. 
  p.setup = () => {
    p.createCanvas(400, 400);
    // p.frameRate(1)
    flowerPower(p)
  };

  p.draw = () => {
    // landscape(p)
    // iceland(p)
    //intractiveSun(p)
    // racingCaterpiller(p)
    intractiveFlower(p)
   

  };
  p.mousePressed = () => {
    // startRace()
    mousePressed(p)
  }
};

new p5(sketch);



