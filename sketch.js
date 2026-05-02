// ===============================
// MERGED GAME (WITH LEVEL 3 - COMBO MODE)
// ===============================


// ===== IMAGES =====
let SPRITE_EAST, SPRITE_WEST, SPRITE_SOUTH, SPRITE_NORTH;
let bgBedroom, bgStage2;
let imgPhone, imgDS;


// ===== STATE =====
let state = 0; // 0 = level1, 1 = transition, 2 = level2, 3 = level3
let transitionTimer = 0;


// ===============================
// ===== LEVEL 1 =================
// ===============================

let tileSize = 40;
let tilesX = 20;
let tilesY = 15;

let tileMap = [];
let graphicsMap;
let tileRules;


let level0 = {
graphicsMap: [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1],
[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,1,0,1],
[1,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1],
[1,0,1,1,1,0,1,1,1,0,1,1,1,1,1,1,0,1,0,1],
[1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1,0,1],
[1,1,1,0,1,1,1,0,1,1,1,1,1,1,0,1,0,1,0,1],
[1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1,0,0,0,1],
[1,0,1,1,1,0,1,1,1,1,1,1,0,1,0,1,1,1,0,1],
[1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1],
[1,1,1,0,1,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1],
[1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
[1,0,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,0,1],
[1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,2,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
],
tileRules: null
};

level0.tileRules = level0.graphicsMap;


// ===== CHARACTER =====
let character = {
  x: tileSize,
  y: tileSize,
  velX: 0,
  velY: 0,

  move() {
    let nextX = this.x + this.velX * tileSize;
    let nextY = this.y + this.velY * tileSize;

    let col = nextX / tileSize;
    let row = nextY / tileSize;

    if (tileRules[row][col] !== 1) {
      this.x = nextX;
      this.y = nextY;
    }

    this.velX = 0;
    this.velY = 0;
  }
};


// ===============================
// ===== LEVEL 2 =================
// ===============================

let player = {
  col: 0,
  row: Math.floor(tilesY / 2),
  facing: "right"
};

let phones = [];
let ds = { col: 18, row: 7 };


// ===============================
// ===== LEVEL 3 (COMBO MODE) ====
// ===============================

let combo = 0;
let score = 0;
let comboDS = { x: 300, y: 200 };
let comboPhones = [];


// ===============================
// ===== PRELOAD =====
// ===============================
function preload() {

  SPRITE_EAST = loadImage("East.png");
  SPRITE_WEST = loadImage("West.png");
  SPRITE_SOUTH = loadImage("South.png");
  SPRITE_NORTH = loadImage("North.png");

  imgPhone = loadImage("phone.png");
  imgDS = loadImage("ds.png");

  bgBedroom = loadImage("bedroom.png");
  bgStage2 = loadImage("amy sunset.JPG");
}


// ===============================
// ===== SETUP =====
// ===============================
function setup() {

  createCanvas(tilesX * tileSize, tilesY * tileSize);

  graphicsMap = level0.graphicsMap;
  tileRules = level0.tileRules;
}


// ===============================
// ===== DRAW =====
// ===============================
function draw() {

  if (state === 0) drawLevel1();
  else if (state === 1) drawTransition();
  else if (state === 2) drawLevel2();
  else if (state === 3) drawLevel3();
}


// ===============================
// ===== LEVEL 1 =====
// ===============================
function drawLevel1() {

  for (let x = 0; x < tilesX; x++) {
    for (let y = 0; y < tilesY; y++) {

      let tile = graphicsMap[y][x];

      if (tile === 1) fill("purple");
      else fill("black");

      rect(x * tileSize, y * tileSize, tileSize, tileSize);

      if (tile === 2) {
        image(imgDS, x * tileSize, y * tileSize);
      }
    }
  }

  tint(255, 180);
  image(bgBedroom, 0, 0, width, height);
  noTint();

  character.move();
  image(SPRITE_SOUTH, character.x, character.y);

  let col = character.x / tileSize;
  let row = character.y / tileSize;

  if (graphicsMap[row][col] === 2) {
    state = 1;
    transitionTimer = millis();
  }
}


// ===============================
// ===== TRANSITION =====
// ===============================
function drawTransition() {

  background(0);

  fill("white");
  textAlign(CENTER);
  textSize(30);
  text("NEXT LEVEL", width / 2, height / 2);

  if (millis() - transitionTimer > 3000) {
    state = 2;
  }
}


// ===============================
// ===== LEVEL 2 =====
// ===============================
function drawLevel2() {

  image(bgStage2, 0, 0, width, height);

  drawPlayer2();
  image(imgDS, ds.col * tileSize, ds.row * tileSize);

  fill("white");
  textSize(28);
  textAlign(CENTER);
  text("AVOID THE PHONES", width / 2, height / 2);

  if (frameCount % 40 === 0) {
    phones.push({
      x: random(width),
      y: -20,
      speed: random(1.5, 3)
    });
  }

  for (let p of phones) {
    p.y += p.speed;
    image(imgPhone, p.x, p.y);

    let px = player.col * tileSize;
    let py = player.row * tileSize;

    if (
      p.x < px + 40 &&
      p.x + 30 > px &&
      p.y < py + 40 &&
      p.y + 30 > py
    ) {
      player.col = 0;
      player.row = Math.floor(tilesY / 2);
      phones = [];
    }
  }

  // GO TO LEVEL 3
  if (player.col === ds.col && player.row === ds.row) {
    state = 3;
  }
}


// ===============================
// ===== LEVEL 3 (COMBO MODE) ====
// ===============================
function drawLevel3() {

  background(20);

  drawPlayer2();

  // draw DS
  image(imgDS, comboDS.x, comboDS.y);

  // spawn phones
  if (frameCount % 50 === 0) {
    comboPhones.push({
      x: random(width),
      y: -20,
      speed: random(2, 4)
    });
  }

  for (let p of comboPhones) {
    p.y += p.speed;
    image(imgPhone, p.x, p.y);

    let px = player.col * tileSize;
    let py = player.row * tileSize;

    if (
      p.x < px + 40 &&
      p.x + 30 > px &&
      p.y < py + 40 &&
      p.y + 30 > py
    ) {
      combo = 0; // RESET COMBO
      comboPhones = [];
    }
  }

  // collect DS
  let px = player.col * tileSize;
  let py = player.row * tileSize;

  if (
    px < comboDS.x + 40 &&
    px + 40 > comboDS.x &&
    py < comboDS.y + 40 &&
    py + 40 > comboDS.y
  ) {
    combo++;
    score += combo;

    // move DS
    comboDS.x = random(width - 40);
    comboDS.y = random(height - 40);
  }

  fill("white");
  textSize(20);
  textAlign(LEFT);
  text("Combo: " + combo, 10, 20);
  text("Score: " + score, 10, 40);
}


// ===== PLAYER DRAW =====
function drawPlayer2() {

  let img = SPRITE_SOUTH;

  if (player.facing === "left") img = SPRITE_WEST;
  if (player.facing === "right") img = SPRITE_EAST;
  if (player.facing === "up") img = SPRITE_NORTH;

  image(img, player.col * tileSize, player.row * tileSize);
}


// ===============================
// ===== INPUT =====
// ===============================
function keyPressed() {

  if (state === 0) {

    if (keyCode === LEFT_ARROW) character.velX = -1;
    if (keyCode === RIGHT_ARROW) character.velX = 1;
    if (keyCode === UP_ARROW) character.velY = -1;
    if (keyCode === DOWN_ARROW) character.velY = 1;
  }

  else {

    let newCol = player.col;
    let newRow = player.row;

    if (keyCode === LEFT_ARROW) {
      newCol--;
      player.facing = "left";
    }

    if (keyCode === RIGHT_ARROW) {
      newCol++;
      player.facing = "right";
    }

    if (keyCode === UP_ARROW) {
      newRow--;
      player.facing = "up";
    }

    if (keyCode === DOWN_ARROW) {
      newRow++;
      player.facing = "down";
    }

    if (
      newCol >= 0 && newCol < tilesX &&
      newRow >= 0 && newRow < tilesY
    ) {
      player.col = newCol;
      player.row = newRow;
    }
  }
}