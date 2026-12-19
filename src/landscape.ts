import p5 from "p5";

export function landscape(p: p5) {
  // sky blue background
  p.background(135, 206, 235);
  // sun in top right
  p.fill('yellow')
  p.stroke("orange")
  p.strokeWeight(20)
  p.circle(550, 50, 100)
  // grass on bottom half
  p.stroke(0)

  p.strokeWeight(1)
  p.fill('green')
  p.rect(0, 200, 600, 200)
  // emojis
  p.textSize(75)
  p.text("🌸", 100, 250) // flower
  p.text("🐞", p.mouseX, p.mouseY) // ladybug
  // p.fill("blue")
  // p.ellipse(100, 300 ,100 , 50)
  // p.fill("aqua")
  // p.square(50, 50, 200)
  // p.fill(200,200,222)
  // p.quad(0, 0, 0 , 50, 50, 30, 50,0 )

}
