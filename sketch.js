let angle = -30;
anglechange = 1;
let angle2 = 20;
anglechange2 = -0.5;
let redset = [255,255,255,253,250,245,241,238,238,238,241,245,250,253];
let greenset = [255,255,255,250,240,222,209,200,200,200,209,222,240,250];
let blueset = [255,255,255,244,222,179,150,128,128,128,150,179,222,244];

let sway = 0;
let bob = 0;

function setup() {
  createCanvas(400, 600);
    rectMode(CENTER);
  angleMode(DEGREES);
  noStroke();
}

function draw() {
  background(255);
sway = sin(frameCount * 0.03) * 8;
  bob = sin(frameCount * 0.05) * 6;
  let shift = floor(frameCount / 40);
  for (let i = 0; i < 6; i++) {  
    let colorIndex = (i + shift) % redset.length;
    let yPos = 550 - (i * 100);   
    push();
    for (let i = 0; i < 20; i++) {
      let shift = floor(frameCount / 20);
      let colorIndex = (i + shift) % redset.length;
      fill(redset[colorIndex], greenset[colorIndex], blueset[colorIndex]);
      let yPos = 550 - (i * 25);
      rect(200, yPos, 500, 25);
    }
    //hourglass outline
    stroke('black');
    strokeWeight(4);
    noFill();
    //triangle(125, 397, 200, 302, 275, 397);
    //triangle(125, 203, 200, 298, 275, 203);
    pop();
  }
  
  //mask layer shape
  noStroke();
  fill('white');
  rect(200,100,400,200);
  rect(200,500,400,200); 
  beginShape();
  vertex(0, 200);
  vertex(400, 200);
  vertex(400, 400);
  vertex(0, 400);
  beginContour();
  vertex(150, 397);
  vertex(250, 397);
  vertex(200, 302);
  endContour();
  beginContour();
  vertex(125, 203);
  vertex(200, 298);
  vertex(275, 203);
  endContour();
  endShape(CLOSE);
        push();
  scale(.5);
  translate(200,600);
  drawSkirt(sway, bob);
  drawBoots();
  pop();
    push();
      stroke('black');
    scale(1);
    translate(0,0);
    strokeWeight(4);
    noFill();
    triangle(150, 397, 200, 302, 250, 397);
    triangle(125, 203, 200, 298, 275, 203);
    pop();
  // minute hand
  push();
  translate(150,240);
  //let angle = frameCount * 0.01;
  angle = angle + anglechange;
  if (angle>85){
  anglechange=anglechange*-1; 
  }
    if (angle<-30){
  anglechange=anglechange*-1; 
  }
  //print(angle);
  rotate(angle);
  fill('black');
  circle(0,0,50);
  stroke('black');
  triangle(-100,90,-80,110,-100,110);
    push();
    strokeWeight(10);
    line(-5,0,-90,100); 
    pop();

  //left shoulder (clock)
  fill('white');
  circle(0,0,30);
  line(-15,0,-10,0);
  line(15,0,10,0);
  line(0,15,0,10);
  line(0,-15,0,-10);
  rotate(120);
  line(-15,0,-10,0);
  line(15,0,10,0);
  line(0,15,0,10);
  line(0,-15,0,-10);
  rotate(120);
  line(-15,0,-10,0);
  line(15,0,10,0);
  line(0,15,0,10);
  line(0,-15,0,-10); 
  pop()

  //hour hand
  push();
  translate(255,240);
  //20 low
  //-130 high
  angle2 = angle2 + anglechange2;
  if (angle2<-130){
  anglechange2=anglechange2*-1; 
  }
    if (angle2 > 20){
  anglechange2=anglechange2*-1; 
  }
  rotate(angle2);
  fill('black');
  circle(0,0,70);
  stroke('black');
  triangle(0,70,20,70,10,100);
  
    push();
    strokeWeight(10);
    line(0,0,10,80);
    pop();
  
  // right shoulder (clock)
  fill('white');
  circle(0,0,50);
  line(-25,0,-20,0);
  line(25,0,20,0);
  line(0,25,0,20);
  line(0,-25,0,-20);
  rotate(120);
  line(-25,0,-20,0);
  line(25,0,20,0);
  line(0,25,0,20);
  line(0,-25,0,-20);
  rotate(120);
  line(-25,0,-20,0);
  line(25,0,20,0);
  line(0,25,0,20);
  line(0,-25,0,-20);
  pop();



  
  scale(.4);
  push();
  translate(150, -100); 
  fill(156,140,185);
  noStroke();
beginShape(); //neck
vertex(338, 535); 
vertex(362, 535); 
vertex(382, 590); 
vertex(318, 590); 
endShape(CLOSE);
//face
  bezier(350, 250,59, 256,143, 532,350, 545);
  bezier(350, 545, 557, 532,641, 256,350, 250);
   beginShape();
  vertex(427, 231);
  vertex(428, 288);
  vertex(226, 288);
  vertex(264, 231);
  endShape(CLOSE);
  //ears
  triangle(317, 297,250, 180,12, 406);
  triangle(383, 297,450, 180,688, 406);
  // Left ear end
fill(75,31,111);
triangle(89, 331,10, 407,170, 350);
  // right ear end
triangle(611,331,690,407,530,350);
//ear ball??
  circle(686, 405, 30);
  circle(13, 405, 30);
  // Black star eyes
fill(0);
// Left star
push();
translate(250, 343); // centre of star
rotate(sin(frameCount * 0.02) * 0.15);
beginShape();
vertex(-5, -97);
vertex(23, -21);
vertex(92, 10);
vertex(36, 27);
vertex(50, 94);
vertex(-9, 55);
vertex(-62, 97);
vertex(-48, 28);
vertex(-90, -1);
vertex(-23, -15);
endShape(CLOSE);
pop();
// Right star
push();
translate(450, 343); 
rotate(-sin(frameCount * 0.02) * 0.15);
beginShape();
vertex(5, -97);
vertex(-23, -21);
vertex(-92, 10);
vertex(-36, 27);
vertex(-50, 94);
vertex(9, 55);
vertex(62, 97);
vertex(48, 28);
vertex(90, -1);
vertex(23, -15);
endShape(CLOSE);
pop();
  // Blinking triangle 
  let blink = frameCount % 120 < 12;
  fill(255);
  if (!blink) {
    // Left 
    triangle(
      250, 335,
      235, 365,
      265, 365
    );
    // Right 
    triangle(
      450, 335,
      435, 365,
      465, 365
    );
  } else {
    // Closed eyes
    stroke(255);
    strokeWeight(4);
    line(235, 350, 265, 350);
    line(435, 350, 465, 350);
    strokeWeight(1);
    stroke(0);
  }
  // Tongue 
let tongueOut = frameCount % 180 < 30;
// Mouth
stroke(0);
strokeWeight(3);
line(340, 460, 360, 460);
if (tongueOut) {
  fill(255, 120, 150);
  noStroke();
  beginShape();
  vertex(343, 460);
  vertex(357, 460);
  vertex(360, 480);
  vertex(350, 490);
  vertex(340, 480);
  endShape(CLOSE);
  stroke(220, 80, 120);
  line(350, 465, 350, 486);
}
  pop();

}

function drawSkirt(sway, bob) {
  noStroke();

  // Soft ground shadow
  fill(0, 0, 0, 30);
  ellipse(200, 425 + bob, 300, 40);

  // --- Back layer (peeks out at the hem for a layered look) ---
  fill(55, 55, 65);
  beginShape();
  vertex(200 + sway * 0.3, 200 + bob);
  vertex(112, 200 + bob);
  vertex(48 + sway, 428 + bob);
  vertex(352 + sway, 428 + bob);
  vertex(288, 200 + bob);
  endShape(CLOSE);

  // --- Main skirt ---
  fill(80, 80, 90);
  beginShape();
  vertex(200 + sway * 0.3, 200 + bob);
  vertex(120, 200 + bob);
  vertex(60 + sway, 420 + bob);
  vertex(340 + sway, 420 + bob);
  vertex(280, 200 + bob);
  endShape(CLOSE);

  // --- Lighter panel for depth ---
  fill(110, 110, 125);
  beginShape();
  vertex(200 + sway * 0.3, 200 + bob);
  vertex(160, 210 + bob);
  vertex(140 + sway, 420 + bob);
  vertex(200 + sway, 420 + bob);
  endShape(CLOSE);

  // --- Hem trim (a contrasting band along the bottom) ---
  fill(50, 50, 60);
  beginShape();
  vertex(60 + sway, 400 + bob);
  vertex(340 + sway, 400 + bob);
  vertex(340 + sway, 420 + bob);
  vertex(60 + sway, 420 + bob);
  endShape(CLOSE);

  // --- Vertical pleats (darker lines down the skirt) ---
  stroke(55, 55, 65);
  strokeWeight(2);
  line(145 + sway * 0.5, 210 + bob, 100 + sway, 420 + bob);
  line(175 + sway * 0.5, 205 + bob, 160 + sway, 420 + bob);
  line(225 + sway * 0.5, 205 + bob, 240 + sway, 420 + bob);
  line(255 + sway * 0.5, 210 + bob, 300 + sway, 420 + bob);

  // --- Waistband ---
  fill(45, 45, 55);
  rect(120, 195 + bob, 160, 14);

  // --- Buckle on the waistband ---
  noStroke();
  fill(190, 190, 200);
  rect(190, 197 + bob, 20, 10);
  fill(45, 45, 55);
  rect(196, 199 + bob, 8, 6);

  // --- 3 eyes inside the skirt, each animating on its own ---
  let eyePositions = [
    [120, 360, 0],   // eye 1
    [270, 330, 2],   // eye 2
    [200, 240, 4]    // eye 3
  ];

  for (let i = 0; i < eyePositions.length; i++) {
    let ex = eyePositions[i][0] + sway * 0.5;
    let ey = eyePositions[i][1] + bob;

    ex += sin(frameCount * 0.05 + i * 2) * 4;
    ey += cos(frameCount * 0.04 + i * 1.5) * 3;

    let blink = (frameCount + i * 60) % 120 < 8 ? 3 : 0;

    // Eye white
    fill(255);
    stroke(0);
    strokeWeight(2);
    ellipse(ex, ey, 24, 20 - blink);

    // Pupil
    let lookX = sin(frameCount * 0.03 + i) * 3;
    let lookY = cos(frameCount * 0.03 + i) * 2;
    fill(0);
    noStroke();
    ellipse(ex + lookX, ey + lookY, 7, 7);

    // Eyelashes
    stroke(1);
    strokeWeight(2.5);
    for (let l = -2; l <= 2; l++) {
      let lx = ex + l * 4;
      let ly = ey - 8 + blink;
      line(lx, ly, lx + l * 2, ly - 5);
    }
  }
}

function drawBoots() {
  drawBoot(110);
  drawBoot(250);
}

function drawBoot(x) {
  fill(30, 30, 35);

  beginShape();
  vertex(x, 420);
  vertex(x + 50, 420);
  vertex(x + 26, 520);
  vertex(x + 4, 520);
  endShape(CLOSE);

  beginShape();
  vertex(x + 4, 530);
  vertex(x + 36, 545);
  vertex(x + 50, 500);
  vertex(x - 10, 505);
  endShape(CLOSE);

  triangle(x + 6, 500, x + 2, 570, x + 14, 570);
  rect(x - 4, 560, 24, 24);

  triangle(x - 10, 505, x - 22, 523, x + 2, 520);

  fill(180, 180, 185);
  for (let i = 0; i < 3; i++) {
    let sy = 430 + i * 28;
    triangle(x + 6, sy, x + 13, sy + 14, x + 20, sy);
    triangle(x + 20, sy, x + 27, sy + 14, x + 34, sy);
  }

  fill(60, 60, 65);
  rect(x + 3, 425, 6, 90);
}
