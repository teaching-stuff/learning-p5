import p5 from "p5";

let startLine = 30
let finishLine = 400
let circX = startLine
let spacing = 20
let eyeSize = 15
let numCaterpillars = 3
let caterpillarEnds: number[] = []
let isRacing = false
export function racingCaterpiller(p: p5) {

  p.frameRate(3)
  for (let i = 0; i < numCaterpillars; i++) {
    caterpillarEnds.push(startLine)
  }
  p.background(121, 96, 76)
  p.noStroke();
  p.fill(0)
  p.rect(startLine, 0, 5, p.height)
  p.fill(0, 225, 0);
  p.rect(finishLine, 0, 20, p.height)

  circX += spacing;
  if (isRacing === true) {
    moveCaterpllars(p)
  } else {

    writeStart(p)
  }
  drawCaterpillars(p);
 
  checkWinner(p)

}

function drawCaterpillar(p: p5, x: number, y: number, segments: number) {

  for (let i = 0; i < segments; i += 1) {
    p.fill(255, 0, 200);
    p.stroke(0)
    p.strokeWeight(1)
    p.circle(x, y, 50)
    x += spacing
  }
  p.fill(0)
  p.stroke(255)
  p.strokeWeight(3)
  p.circle(x, y - eyeSize, eyeSize)
  p.circle(x - eyeSize, y - eyeSize, eyeSize)
}

function drawCaterpillars(p: p5) {
  for (let i = 0; i < numCaterpillars; i += 1) {
    let padding = p.height / numCaterpillars
    let y = (i + 0.5) * padding
    let crawl = p.round(p.random(3, 6))
    drawCaterpillar(p, caterpillarEnds[i], y, crawl)
  }
}

export function moveCaterpllars(p: p5) {
  for (let i = 0; i < numCaterpillars; i += 1) {
    let move = p.round(p.random(5, 30))
    caterpillarEnds[i] += move
  }
}

export function startRace() {
  isRacing = true
}
function writeStart(p: p5) {
  p.textSize(24);
  p.textAlign('center')
  p.fill(255)
  p.noStroke()
  p.text("🏁 Click to start!", p.width / 2, p.height / 2);
}


function checkWinner(p: p5) {
  for (let i = 0; i < caterpillarEnds.length; i += 1) {
    if (caterpillarEnds[i] >= finishLine) {
      p.textSize(24)
      p.textAlign('center')
      p.fill(255)
      p.noStroke()
      p.text(`Caterpiller ${i + 1} wins!`, p.width / 2, p.height / 2)
      p.noLoop()
    }
  }
}
