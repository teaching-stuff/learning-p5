import p5 from "p5";

let cloudOneX = 50
let lineXone = 0
let lineYone = 0
export function iceland(p: p5) {
  cloudOneX = p.frameCount % p.width
  p.background('navy')
  p.fill(255)
  p.stroke(0)
  p.circle(350, 50, 100)

  p.stroke("navy")
  p.fill("navy")
  p.circle(320, 50, 100)

  p.stroke(0)
  p.fill(80)
  p.triangle(-40, 300, 75, 100, 250, 300)
  p.triangle(100, 300, 300, 100, 500, 300)

  p.fill("green")
  p.rect(0, 300, 450, 100)
  p.fill(255)
  p.ellipse(cloudOneX, 50, 80, 40)
  p.ellipse(cloudOneX - 40, 100, 60, 20)
  p.ellipse(cloudOneX + 20, 150, 40, 10)

  p.fill("rgb(118,80,72)")
  p.rect(40, 270, 15, 50)
  p.fill("green")
  p.triangle(25, 270, 45, 240 - p.frameCount % 290, 70, 270)
  p.fill(255)

  p.fill("rgb(118,80,72)")
  p.rect(340, 330, 15, 50)
  p.fill("green")
  p.triangle(325, 330, 345, 240 - p.frameCount % 290, 370, 330)

  p.stroke("yellow")
  p.line(lineXone, lineYone, lineXone + 30, lineYone - 30)
  lineXone = p.random(0, p.width)
  lineYone = p.random(0, p.height / 2)
  p.text(`mouseX: ${p.mouseX}, mouseY: ${p.mouseY} frameCount: ${p.frameCount} , width: ${p.width}`, 20, 20)
} 
