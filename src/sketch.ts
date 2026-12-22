import p5 from "p5";
let flower1: p5.Image, flower2: p5.Image, flower3: p5.Image, water: p5.Image
let flowerY = 200
let flowerSize = 20
let garden: p5.Graphics
const sketch = (p: p5) => {
  // create a canvas 600 pixels wide 
  // and 400 pixels high. 
  p.preload = () => {
    flower1 = p.loadImage("assets/flower-1.png");
    flower2 = p.loadImage("assets/flower-2.png");
    flower3 = p.loadImage("assets/flower-3.png");
    water = p.loadImage("assets/Water.gif");
  };
  p.setup = () => {

    p.createCanvas(400, 400)

    garden = p.createGraphics(400, 400)
    p.imageMode('center')
    flower1.resize(100, 100)
    flower2.resize(100, 100)
    flower3.resize(100, 100)
    water.resize(50, 50)
    water.pause()
    water.delay(5)
    // flower1.filter('posterize')
    // flower2.filter("erode")
    // flower3.filter("dilate")
    // p.frameRate(1)
    //flowerPower(p)
  };

  p.draw = () => {
    // landscape(pL)
    // iceland(p)
    //intractiveSun(p)
    // racingCaterpiller(p)
    //intractiveFlower(p)
    //mediaObject(p)
    p.background(255)
    drawStems(p)

    p.image(garden, p.width / 2, p.height / 2)
    p.image(water, p.mouseX, p.mouseY)
    // growFlowers(p)
    if (p.mouseIsPressed) {
      paintFlower(p, flower1, 50, 100)
      paintFlower(p, flower2, 150, 100)
      paintFlower(p, flower3, 250, 100)

    }
  };
  p.mousePressed = () => {
    // startRace()
    // mousePressed(p)
    water.play();
  }
  p.mouseReleased = () => {
    water.reset();
    water.pause()
  }
  p.keyPressed = () => {
    if (p.key === "s") {
      p.saveGif('garden', 5, {})
    }
    garden.clear()
  }
};
function drawStems(p: p5) {
  p.stroke("brown")
  p.strokeWeight(3)
  p.line(100, 400, 100, flowerY)
  p.line(200, 400, 200, flowerY)
  p.line(300, 400, 300, flowerY)
}

function growFlowers(p: p5) {
  p.image(flower1, 100, flowerY, flowerSize, flowerSize)
  p.image(flower2, 200, flowerY, flowerSize, flowerSize)
  p.image(flower3, 300, flowerY, flowerSize, flowerSize)
  if (p.mouseIsPressed) {
    if (flowerY > 100) {
      flowerY -= 1;
    }
    if (flowerSize < 20) {
      flowerSize += 1
    }
  }
}
function paintFlower(p: p5, img: p5.Image, x: number, y: number) {
  let sourceX = p.random(0, flower1.width)
  let sourceY = p.random(0, flower1.height)
  let c = img.get(sourceX, sourceY)
  garden.stroke(c)
  garden.strokeWeight(p.random(5, 10))
  garden.point(sourceX + x, sourceY + y)
}
new p5(sketch);



