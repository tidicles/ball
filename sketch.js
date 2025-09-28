let balls = [];

function setup() {
  createCanvas(400, 400);
  noStroke();

  // Make 3 bouncing balls with random directions
  for (let i = 0; i < 3; i++) {
    balls.push({
      x: width / 2,
      y: height / 2,
      vx: random([-5, 5]),  // random left/right
      vy: random([-5, 5]),  // random up/down
      col: color(random(255), random(255), random(255))
    });
  }
}

function draw() {
  // Do NOT clear background → trails are left
  fill(255, 20);  
  rect(0, 0, width, height);  // faint fade so trails don’t last forever

  for (let b of balls) {
    fill(b.col);
    circle(b.x, b.y, 30);

    // Move
    b.x += b.vx;
    b.y += b.vy;

    // Bounce on walls
    if (b.x >= width || b.x <= 0) {
      b.vx *= -1;
    }
    if (b.y >= height || b.y <= 0) {
      b.vy *= -1;
    }
  }
}
