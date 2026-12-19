import p5 from "p5";
import { iceland } from "./iceland";
import { intractiveSun } from "./intractiveSum";

const sketch = (p: p5) => {
  // create a canvas 600 pixels wide 
  // and 400 pixels high. 
  p.setup = () => {
    p.createCanvas(600, 400);
  };

  p.draw = () => {
    // landscape(p)
    // iceland(p)
    intractiveSun(p)
  };
};

new p5(sketch);



