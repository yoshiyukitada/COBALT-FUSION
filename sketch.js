
let blobs = [];
let t = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  noStroke();

  for (let i = 0; i < 12; i++) {
    blobs.push({
      x: random(width),
      y: random(height),
      size: random(100, 250),
      phase: random(TWO_PI),
      speed: random(0.15, 0.45),
      seed: random(1000)
    });
  }
}

function draw() {
  t += 0.012;
  background(2, 4, 25);

  blendMode(ADD);

  for (let b of blobs) {
    let x = b.x
      + sin(t * b.speed + b.phase) * 100
      + sin(t * 0.3 + b.seed) * 65;

    let y = b.y
      + cos(t * b.speed * 0.7 + b.phase) * 90
      + cos(t * 0.2 + b.seed) * 55;

    let s = b.size *
      (1 + sin(t * 0.6 + b.seed) * 0.12);

    // BLUE LIQUID LAYERS
    for (let j = 8; j >= 1; j--) {
      let d = s * (1 + j * 0.11);

      fill(0, 45 + j * 9, 220 + j * 4, 9);

      ellipse(
        x + sin(t + j + b.seed) * j * 3,
        y + cos(t * 0.8 + j + b.seed) * j * 4,
        d,
        d * 0.76
      );
    }

    // COBALT CORE
    fill(15, 70, 255, 35);
    ellipse(x, y, s, s * 0.72);

    // VIOLET LAYER
    fill(100, 35, 255, 20);
    ellipse(
      x + sin(t * 0.4 + b.seed) * 25,
      y + cos(t * 0.35 + b.seed) * 25,
      s * 0.6,
      s * 0.45
    );

    // CYAN HIGHLIGHT
    fill(0, 180, 255, 30);
    ellipse(
      x - s * 0.15,
      y - s * 0.18,
      s * 0.25,
      s * 0.12
    );
  }

  blendMode(BLEND);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
