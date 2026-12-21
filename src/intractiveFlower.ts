import p5 from "p5";
let flowers: Flower[] = [];
export function intractiveFlower(p: p5) {
  p.background('lightblue')
  p.textSize(100)
  // for (let flower of flowers) {
  //   drawFlower(p, flower)
  // }
  updateAndDrawFlowers(p)
}

function createFlower(p: p5) {
  let flower = {
    x: p.random(20, 280),
    y: p.random(20, 280),
    size: p.random(20, 75),
    lifespan: p.random(255, 300),
    color: p.color(p.random(255), p.random(255), p.random(255))
  }
  return flower
}
function drawFlower(p: p5, flower: Flower) {
  p.noStroke();
  p.fill(flower.color)

  p.ellipse(flower.x, flower.y, flower.size / 2, flower.size)
  p.ellipse(flower.x, flower.y, flower.size, flower.size / 2)

  p.fill(255, 204, 0)
  p.circle(flower.x, flower.y, flower.size / 2)
}

export function flowerPower(p: p5) {
  for (let i = 0; i < 20; i += 1) {
    let flower = createFlower(p);
    flowers.push(flower)

  }
}
function updateAndDrawFlowers(p: p5) {
  for (let flower of flowers) {

    drawFlower(p, flower)

    flower.size *= 0.99;
    flower.lifespan -= 1;

    if (flower.lifespan <= 0) {
      let i = flowers.indexOf(flower)
      flowers.splice(i, 1)
    }
  }
}
export function mousePressed(p: p5) {
  let flower = createFlower(p)
  flower.x = p.mouseX
  flower.y = p.mouseY
  flowers.push(flower)
}
export interface Flower { x: number, y: number, size: number, lifespan: number, color: p5.Color, }
