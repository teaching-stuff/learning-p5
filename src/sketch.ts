import p5 from "p5";
import { iceland } from "./iceland";
import { intractiveSun } from "./intractiveSum";
import { racingCaterpiller, startRace } from "./racingCaterpiller";

const sketch = (p: p5) => {
  // create a canvas 600 pixels wide 
  // and 400 pixels high. 
  p.setup = () => {
    p.createCanvas(500, 500);
  };

  p.draw = () => {
    // landscape(p)
    // iceland(p)
    //intractiveSun(p)
    racingCaterpiller(p)
  };
  p.mousePressed = () => {
    startRace()
  }
};

new p5(sketch);



