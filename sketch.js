let snows = [];

class Snow {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(2, 6);
    this.speed = random(1, 3);
  }
  
  move() {
    this.y += this.speed;
    if (this.y > height) {
      this.y = 0;
      this.x = random(width);
    }
    if(this.y>= height-this.size){
      this.speed = 0;
    }
  }
  
  show() {
    //b
    fill(255);
    noStroke();
    ellipse(this.x, this.y, this.size);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < 100; i++) {
    snows.push(new Snow());
  }
}

function draw() {
  background(0);
  for (let s of snows) {
    s.move();
    s.show();
  }
}
