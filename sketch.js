let cnv;
let gameState = "title"
let timeLimit = 60000;
let startTime
let timeUp = false;
let items = [];
let conveySpeed = 2;
let conveyOffset = 0;
let score = 0;
let gameFont;
let player;
let bo;
let blitz;
let nick;
let boShots = [];
let blitzShots = [];
let nickShots = [];
let playerShots = [];
let shotCooldown = 0;
let press = 0;
let psCooldown = 500;
let present;
let bow;
let boArt;
let blitzEvil;
let nickBlast;
let textBox;
let boHappy;
let boSad;
let blitzHappy
let nickHappy;
let nickLaugh;
let nickEvil;
let sprite;
let elfBg;
let elfTitle;
let blitzBg1;
let blitzBg2;
let blitzBg3;
let boBg1;
let boBg2;
let boBg3;
let nickBg1;
let nickBg2;
let blitzFightBg;
let boFightBg;
let nickFightBg;
let blitzKo;
let boKo;
let nickKo;
let replay = false;
let wrapBg;
let titleCard;
let titleCardReplay;
let textCard;
let shootClear = true;
async function setup(){
  cnv= createCanvas(800, 600);
  centerCanvas();
  noSmooth();
  gameFont = await loadFont("assets/gamefont.ttf")
  present = await loadImage("assets/present.png")
  present.resize(400,0)
  bow = await loadImage("assets/bow.png")
  bow.resize(400,0);
  boArt = await loadImage("assets/boevil.png");
  bow.resize(400,0);
  blitzEvil = await loadImage("assets/blitzevil.png")
  blitzEvil.resize(400,0);
  nickBlast = await loadImage("assets/nickblast.png")
  nickBlast.resize(500,0);
  textBox = await loadImage("assets/textbox.png")
  textBox.resize(800,0)
  boHappy = await loadImage("assets/bohappy.png")
  boHappy.resize(500,0)
  boSad = await loadImage("assets/bosad.png")
  boSad.resize(500,0)
  blitzHappy = await loadImage("assets/blitzhappy.png")
  blitzSad = await loadImage("assets/blitzsad.png")
  nickHappy = await loadImage("assets/nickhappy.png")
  nickLaugh = await loadImage("assets/nicklaugh.png")
  nickEvil = await loadImage("assets/nickevil.png")
  sprite = await loadImage("assets/sprite.png")
  elfBg = await loadImage("assets/elf bg.png")
  elfTitle = await loadImage("assets/elf.png")
  blitzBg1 = await loadImage("assets/blitzbg1.png")
   blitzBg2 = await loadImage("assets/blitzbg2.png")
   blitzBg3 = await loadImage("assets/blitzbg3.png")
  boBg1 = await loadImage("assets/bobg1.png")
   boBg2 = await loadImage("assets/bobg2.png")
   boBg3 = await loadImage("assets/bobg3.png")
  nickBg1 = await loadImage("assets/nickbg.png")
   nickBg2 = await loadImage("assets/nickbg2.png")
  blitzFightBg = await loadImage("assets/blitzfightbg.png")
  boFightBg = await loadImage("assets/bofightbg.png")
  nickFightBg = await loadImage("assets/nickfightbg.png")
  blitzKo = await loadImage("assets/blitzko.png")
  boKo = await loadImage("assets/boko.png")
  nickKo = await loadImage("assets/nickko.png")
  wrapBg = await loadImage("assets/wrapbg.png")
  titleCard = await loadImage("assets/titlecard.png")
  titleCardReplay = await loadImage("assets/titlecardreplay.png")
  textCard = await loadImage("assets/textcard.png")
  rectMode(CENTER);
  player = {
    x: width /2,
    y: height - 100,
    r: 50,
    speed: 5,
    hp: 5, 
    maxHp: 5,
}
bo = {
    x: width /2,
    y: 80,
    r: 90,
    speedX: 2,
    hp: 5, 
    maxHp: 5,
}
  blitz = {
    x: width /2,
    y: 80,
    r: 90,
    speedX: 4,
    hp: 7, 
    maxHp: 7,
}
  nick = {
    x: width /2,
    y: 80,
    r: 100,
    speedX: 6,
    hp: 10, 
    maxHp: 10,
}
}

function centerCanvas(){
  let x = (windowWidth - width) /2;
  let y = (windowHeight - height)/2;
  cnv.position(x,y)
}

function windowResized(){
  centerCanvas();
}

function draw(){
  background(220);
  if (gameState === "title"){
    drawTitle();
  } else if(gameState === "wrap"){
    drawWrap();
  } else if(gameState === "act2"){
    drawActTwo1();
  } else if(gameState === "bofight"){
    drawFightOne();
  } else if(gameState === "act3"){
    drawActThree1();
  } else if(gameState === "blitzfight"){
    drawFightTwo();
  } else if (gameState === "act4"){
    drawActFour();
  } else if(gameState === "nickfight"){
    drawFightThree();
  } else if(gameState === "act22"){
    drawActTwo2();
  }else if(gameState === "act23"){
    drawActTwo3();
  }else if(gameState === "act24"){
    drawActTwo4();
  }else if(gameState === "act25"){
    drawActTwo5();
  }else if(gameState === "act32"){
    drawActThree2();
  } else if(gameState === "act33"){
    drawActThree3();
  } else if(gameState === "act34"){
    drawActThree4();
  } else if(gameState === "act42"){
    drawActFour2();
  } else if(gameState === "act43"){
    drawActFour3();
  } else if(gameState === "act44"){
    drawActFour4();
  } else if(gameState === "tutorial1"){
    drawTutorialOne();
  } else if(gameState === "tutorial2"){
    drawTutorialTwo();
  } else if(gameState === "text"){
    drawText();
  } else if(gameState === "epilogue"){
    drawEpilogue();
  }
}
function drawText(){
  textAlign(CENTER,CENTER)
  textStyle(NORMAL);
  imageMode(CORNER);
  textCard.resize(800,0);
  image(textCard,width/2-400,0)
  textFont(gameFont);
  textSize(32)
  fill(255)
  text("Once every year, millions of presents are delivered all\nover the world by BIG NICK and his team of reindeer.",400, 100);
  text("Big Nick's presents are manufactured and assembled by\nhis WORKER ELVES all year long to prepare for Nick's big night.",400, 200);
  text("As a new worker elf, you have just been assigned your lifetime\ncareer of wrapping presents and today's your first day on the job!",400, 300)
  text("You're about to access your training module for\nnew employee orientation! There's no place like work for the holiday!",400, 400)

text("Click to Continue",400, 500)
sprite.resize(200,0)
image(sprite, width/2-250,400)
}
function drawTitle(){
  if(!replay){
     textAlign(CENTER,CENTER)
  textStyle(NORMAL);
  imageMode(CORNER);
  rectMode(CENTER)
  titleCard.resize(800,0);
  image(titleCard,width/2-400,0)
  textFont(gameFont);
  textSize(40)
  fill(255)
  text("WELCOME TO...",250, 30);
  textSize(200)
  fill(191,69,69)
  text("Jollyland",405, 125);
  fill(255)
  text("Jollyland",400, 120);
  fill(191,69,69)
  strokeWeight(2);
  stroke(255)
  rect(width/2,500,300,50,2)
  noStroke();
  textSize(42)
   fill(255)
  text("Click to Start",400,500)
  }else{
        textAlign(CENTER,CENTER)
  textStyle(NORMAL);
  imageMode(CORNER);
  rectMode(CENTER)
  titleCardReplay.resize(800,0);
  image(titleCardReplay,width/2-400,0)
  textFont(gameFont);
  textSize(40)
  fill(255)
  text("YOU SURVIVED...",250, 30);
  textSize(200)
  fill(191,69,69)
  text("Jollyland",405, 125);
  fill(255)
  text("Jollyland",400, 120);
  fill(191,69,69)
  strokeWeight(2);
  stroke(255)
  rect(width/2,500,300,50,2)
  noStroke();
  textSize(42)
   fill(255)
  text("Click to Replay",400,500) 
  }
 
  
   player = {
    x: width /2,
    y: height - 100,
    r: 50,
    speed: 5,
    hp: 5, 
    maxHp: 5,
}
bo = {
    x: width /2,
    y: 80,
    r: 90,
    speedX: 2,
    hp: 5, 
    maxHp: 5,
}
  blitz = {
    x: width /2,
    y: 80,
    r: 90,
    speedX: 4,
    hp: 7, 
    maxHp: 7,
}
  nick = {
    x: width /2,
    y: 80,
    r: 100,
    speedX: 6,
    hp: 10, 
    maxHp: 10,
}
}
function drawEpilogue(){
  textAlign(CENTER,CENTER)
  textStyle(NORMAL);
  imageMode(CORNER);
  textCard.resize(800,0);
  image(textCard,width/2-400,0)
  textFont(gameFont);
  textSize(32)
  fill(255)
  text("Following Big Nick's defeat, you lead the rest of \nhis former employees in a successful rebellion.",400, 100);
  text("All elves and reindeer are liberated, and they are\nno longer referred to as the ho-ho-holetariat.",400, 200);
  text("As the elves celebrate their liberation, reports come in\nregarding another figure practicing holiday exploitation.",400, 300)
  text("Sources also claim that this tyrant is a \n6-foot tall rabbit. The elves are ready to intervene.\nThe revolution takes no holiday!",400, 420)

text("Press SPACE to Continue",400, 550)
}
function drawTutorialOne(){
  imageMode(CENTER)
  image(elfBg,width/2,height/2,800,600)
  image(elfTitle,width/2,170,450,450)
  textAlign(CENTER,CENTER)
  textFont(gameFont);
  textSize(32)
  text("This training module covers:",width/2,200);
  fill(255,255,255)
  textSize(40)
  text("\"HOW TO PUT RIBBONS ON PRESENTS!\"",width/2,250);
  textSize(32)
  text("STEP 1: Use your mouse to hover over the presents\n as they move across the conveyor belt.",width/2,350);
  text("STEP 2: Click on the present to place the ribbon.",width/2,420);
  text("STEP 3: Rinse and repeat! Isn't work fun?",width/2,470);
  text("Click the screen to continue!",width/2,530);
}
function drawTutorialTwo(){
  textStyle(NORMAL)
  imageMode(CENTER)
  image(elfBg,width/2,height/2,800,600)
  image(elfTitle,width/2,170,450,450)
  textAlign(CENTER,CENTER)
  textFont(gameFont);
  textSize(32)
  text("This training module covers:",width/2,200);
  fill(255,255,255)
  textSize(40)
  text("\"SURVIVING YOUR FIRST FIGHT TO THE DEATH!\"",width/2,250);
  textSize(32)
  text("STEP 1: Use the WASD keys to move around and dodge the \nenemy's attacks.",width/2,330);
  text("STEP 2: If too many attacks hit you, your health bar will be depleted.",width/2,400);
  text("STEP 3: Tap the SPACE bar to fire back at the enemy.\nIf you bring their health bar down to 0, you win!",width/2,470);
  text("Press SPACE to continue!",width/2,550);
  imageMode(CORNER)
}

function drawActTwo1(){
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
   boBg1.resize(800,0)
  image(boBg1, 0,0)
  textSize(32)
  fill(0)
  image(boHappy,100,0,500)
  image(textBox,0,-170,width);
  text("Why howdy there, little sprite! How come we've stopped our\ndecorating? You only need to add ribbons to 4,356,884,0001\npresents to meet your daily quota! You're sooo close!",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Bo",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("Press SPACE to Continue ->",650,580)
}
function drawActTwo2(){
  textFont(gameFont);
  textAlign(LEFT)
  textStyle(NORMAL)
   boBg1.resize(800,0)
  image(boBg1, 0,0)
  textSize(32)
  fill(0)
  image(boHappy,100,0,500)
  image(textBox,0,-170,width);
  text("Oh, how rude of me not to introduce myself! I'm Bo, one of \nBig Nick's top managers and I maintain the company's red tape— \nI mean the company's Ribbon Department! Hee hee!",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Bo",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("Press SPACE to Continue ->",650,580)
}
  function drawActTwo3(){
  textFont(gameFont);
  textAlign(LEFT)
  textStyle(NORMAL)
     boBg1.resize(800,0)
  image(boBg1, 0,0)
  textSize(32)
  fill(0)
  image(boHappy,100,0,500)
  image(textBox,0,-170,width);
  text("Now let's get back to giving all our labor to Big Nick!\nI'll even throw in a free sample of Big Nick's signature\nCaney-Cola™ to keep you motivated! Now with 13% less \nadded carcinogen!",50,480)
  textAlign(CENTER)
    fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Bo",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("[SPACE] No, thanks... ->",650,580)
}
function drawActTwo4(){
  textFont(gameFont);
  textAlign(LEFT)
  textStyle(NORMAL)
   boBg2.resize(800,0)
  image(boBg2, 0,0)
  textSize(26)
  fill(0)
  image(boSad,100,0,500)
  image(textBox,0,-170,width);
  text("Y-you want to LEAVE? I mean I guess we can start the offboarding \nprocess. You'll have to submit a pre-appeal for resignation, and HR will likely get \nback to you in 1400 years? Then, if you're approved, you can file for a \nformal appeal hearing that'll take another 500 years to process, and then... ",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Bo",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("[SPACE] Are you serious? ->",650,580)
}
function drawActTwo5(){
  textFont(gameFont);
  textAlign(LEFT)
  textStyle(NORMAL)
   boBg3.resize(800,0)
  image(boBg3, 0,0)
  textSize(30)
  fill(0)
  boArt.resize(500,0)
  image(boArt,100,0,500)
  image(textBox,0,-170,width);
  text("You either go through the appeals process like a good little elf,\nor you go through the red tape my way. It doesn't matter which \nchoice you pick, you're not getting out of here alive! You better\nwatch out!",50,480)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Bo",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("[SPACE] Confront Bo ->",650,580)
}

function drawActThree1(){
  rectMode(CENTER)
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  blitzBg2.resize(800,0)
  image(blitzBg2, 0,0)
  textSize(32)
  fill(0)
  noSmooth();
  image(blitzHappy,150,0,450,450)
  image(textBox,0,-170,width);
  text("Woahh, what's up bud? Why so pale? You look like you just killed\nsomeone! Say, don't you elves each have another 4 billion presents\nto wrap before you can take a break? ",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Blitz",140,370)
  textSize(24)
  fill(0)
  textStyle(ITALIC)
  text("Press SPACE to Continue ->",650,580)
}
function drawActThree2(){
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  blitzBg2.resize(800,0)
  image(blitzBg2, 0,0)
  textSize(32)
  fill(0)
  image(blitzSad,150,0,450,450)
  image(textBox,0,-170,width);
  text("Wait, don't tell me you're trying to slack on the job! That's not\nchill at all, dude! Work may be hell, but the true hell would be a \nworld without capitalism, broh! The free market never hurt anyone!",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Blitz",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("[SPACE] Question work/life balance ->",600,580)
}
function drawActThree3(){
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  blitzBg3.resize(800,0)
  image(blitzBg3, 0,0)
  textSize(28)
  fill(0)
  image(blitzEvil,150,0,450,450)
  image(textBox,0,-170,width);
  text("You think I LIKE flying around the world in one night with no sleep? My\neyes are still red from last year! But it's all worth lining Big Nick's pockets\nbecause all his wealth will trickle down to us if we work hard enough!",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Blitz",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("[SPACE] Doubt ->",650,580)
}
function drawActThree4(){
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  blitzBg3.resize(800,0)
  image(blitzBg3, 0,0)
  textSize(30)
  fill(0)
  image(blitzEvil,150,0,450,450)
  image(textBox,0,-170,width);
  text("You wanna go, broh? You wanna GO?! Nobody insults the free market\nwithout paying for it. And you're gonna pay with your life!",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Blitz",140,370)
  fill(0)
  textSize(24)
  textStyle(ITALIC)
  text("[SPACE] Let's go, broh ->",650,580)
}

function drawActFour(){
rectMode(CENTER)
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  nickBg1.resize(800,0)
  image(nickBg1, 0,-50)
  fill(255,255,255)
  rect(width/2,200,200,200)
  textSize(32)
  fill(0)
  noSmooth();
  image(nickHappy,150,0,500,500)
  image(textBox,0,-170,width);
  textAlign(LEFT)
  text("Ho-ho-hello, little one. Someone's been rather naughty, haven't they?",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Big Nick",140,370)
  textSize(24)
  fill(0)
  textStyle(ITALIC)
  text("[SPACE] Let me go! ->",650,580)
}
function drawActFour2(){
rectMode(CENTER)
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  nickBg2.resize(800,0)
  image(nickBg2, 0,-50)
  fill(255,255,255)
  rect(width/2,200,200,200)
  textSize(32)
  fill(0)
  noSmooth();
  image(nickLaugh,150,0,500,500)
  image(textBox,0,-170,width);
  textAlign(LEFT)
  text("Ho-ho-no, I'm afraid I can't let you go. You cost me too\nmuch profit with this little stunt you pulled, and I can't let you\nshare what you've learned with the public.",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Big Nick",140,370)
  textSize(24)
  fill(0)
  textStyle(ITALIC)
  text("[SPACE] Are you going to monologue? ->",625,580)
}
function drawActFour3(){
rectMode(CENTER)
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  nickBg2.resize(800,0)
  image(nickBg2, 0,-50)
  fill(255,255,255)
  rect(width/2,200,200,200)
  textSize(30)
  fill(0)
  noSmooth();
  image(nickHappy,150,0,500,500)
  image(textBox,0,-170,width);
  textAlign(LEFT)
  text("You see, I do my best to maintain the image of an altruist, but\nat the end of the day, I'm just a practical businessman. What I do\ncould be viewed as \"exploitative,\" but the welfare of a few elves\nand reindeer is of no concern to me.",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Big Nick",140,370)
  textSize(24)
  fill(0)
  textStyle(ITALIC)
  text("[SPACE] I'm freeing them all ->",630,580)
}
function drawActFour4(){
rectMode(CENTER)
  textFont(gameFont);
  imageMode(CORNER)
  textAlign(LEFT)
  textStyle(NORMAL)
  nickBg2.resize(800,0)
  image(nickBg2, 0,-50)
  fill(255,255,255)
  rect(width/2,200,200,200)
  textSize(28)
  fill(0)
  noSmooth();
  image(nickEvil,150,0,500,500)
  image(textBox,0,-170,width);
  textAlign(LEFT)
  text("I'd like to see you try and stop me! I've been making a profit off of toy\nmanufacturing and distribution for 1,683 years, and nothing's going to stop me \nnow! Every day's a holiday for my wallet! But you of course won't live long\nenough for anyone to ever know!",50,470)
  textAlign(CENTER)
  fill(191,69,69)
  noStroke();
  rect(140,370,170,50,2)
  fill(255,255,255)
  textSize(44)
  text("Big Nick",140,370)
  textSize(24)
  fill(0)
  textStyle(ITALIC)
  text("[SPACE] Fight Nick ->",630,580)
}


function drawFightOne(){
  background(220);
  textAlign (CENTER,CENTER)
  if (player.hp <=0){
  background(30,0,0)
  fill(191,69,69)
  textSize(70)
  text("Game Over", width/2, 300) 
  fill(255,255,255)
  textSize(32)
  text("Press R to Restart Fight", width/2,400)
    return;
  } else if ( bo.hp <=0){
    textStyle(NORMAL)
    boFightBg.resize(800,0)
image(boFightBg, 0,0)
    fill(0,0,0)
    boKo.resize(600,0)
    image(boKo,100,0)
    fill(255,255,255)
    textSize(50)
    text("You Defeated Bo!", width/2,50)
    textSize(40)
    text("Click to Continue\n2 Enemies Remain...", width/2,550)
    return;
  }
boFightBg.resize(800,0)
image(boFightBg, 0,0)
  if (keyIsDown('a') || keyIsDown('A')){
    player.x -= player.speed;
  }
  if (keyIsDown('d') || keyIsDown('D')){
    player.x += player.speed;
  }
  if (keyIsDown('w') || keyIsDown('W')){
    player.y -= player.speed;
  }
  if (keyIsDown('s') || keyIsDown('S')){
    player.y += player.speed;
  }
    player.x = constrain(player.x, player.r, width - player.r);
    player.y = constrain(player.y, player.r, height- player.r);
//bo move
    bo.x += bo.speedX;
    if(bo.x < bo.r || bo.x > width - bo.r){
      bo.speedX *= -1;
    }
//bo shoot
    shotCooldown--;
    if (shotCooldown <= 0){
      let angle = atan2(player.y - bo.y, player.x - bo.x);
      let speed = 4
      boShots.push({
      x: bo.x,
      y: bo.y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      r:10,
      });
      shotCooldown = 50;
    }
    for (let i = boShots.length - 1; i>=0; i--){
      let s = boShots[i];
      s.x += s.vx;
      s.y += s.vy;

      fill (255, 115, 115);
      noStroke();
      ellipse(s.x,s.y,s.r*2);

      if(dist(s.x,s.y, player.x, player.y) < s.r + player.r){
        player.hp--;
        boShots.splice(i,1);
        continue;
      }
      if (s.x <-20 || s.x>width+20||s.y< -20 || s.y> height+20){
        boShots.splice(i,1);
      }
    }
    for(let i = playerShots.length -1; i>=0; i --){
      let ps = playerShots[i];
      ps.y += ps.vy;
      fill(82, 217, 118);
      noStroke();
      ellipse(ps.x,ps.y,ps.r*2);

      if (dist(ps.x,ps.y, bo.x,bo.y)<ps.r + bo.r){
        bo.hp--;
        playerShots.splice(i,1);
        continue;
      }
      if(ps.y <-20){
        playerShots.splice(i,1);
      }
    }
    fill(255,0,0)
    image(boArt,bo.x-50,bo.y,130,130)
    fill(0,255,0)
    image(sprite,player.x-50,player.y-50,100,100)

  drawHealth(40,20,200,20, bo.hp,bo.maxHp, color(255, 155, 155),);
  drawHealth( 540,(560),200,20, player.hp, player.maxHp, color(82, 217, 118),);
  }
function drawFightTwo(){
  background(220);
  textAlign (CENTER,CENTER)
  if (player.hp <=0){
  background(30,0,0)
  fill(191,69,69)
  textSize(70)
  text("Game Over", width/2, 300) 
  fill(255,255,255)
  textSize(32)
  text("Press R to Restart Fight", width/2,400)
    return;
  } else if ( blitz.hp <=0){
    textStyle(NORMAL)
    blitzFightBg.resize(800,0)
image(blitzFightBg, 0,0)
    fill(0,0,0)
    blitzKo.resize(600,0)
    image(blitzKo,100,0)
    fill(255,255,255)
    textSize(50)
    text("You Defeated Blitz!", width/2,50)
    textSize(40)
    text("Click to Continue\n1 Enemy Remains...", width/2,550)
    return;
  }
blitzFightBg.resize(800,0)
image(blitzFightBg, 0,0)
  if (keyIsDown('a') || keyIsDown('A')){
    player.x -= player.speed;
  }
  if (keyIsDown('d') || keyIsDown('D')){
    player.x += player.speed;
  }
  if (keyIsDown('w') || keyIsDown('W')){
    player.y -= player.speed;
  }
  if (keyIsDown('s') || keyIsDown('S')){
    player.y += player.speed;
  }
    player.x = constrain(player.x, player.r, width - player.r);
    player.y = constrain(player.y, player.r, height- player.r);
//bo move
    blitz.x += blitz.speedX;
    if(blitz.x < blitz.r || blitz.x > width - blitz.r){
      blitz.speedX *= -1;
    }
//bo shoot
    shotCooldown--;
    if (shotCooldown <= 0){
      let angle = atan2(player.y - blitz.y, player.x - blitz.x);
      let speed = 4
      blitzShots.push({
      x: blitz.x,
      y: blitz.y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      r:10,
      });
      shotCooldown = 25;
    }
    for (let i = blitzShots.length - 1; i>=0; i--){
      let s = blitzShots[i];
      s.x += s.vx;
      s.y += s.vy;

     fill (255, 115, 115);
      noStroke();
      ellipse(s.x,s.y,s.r*2);

      if(dist(s.x,s.y, player.x, player.y) < s.r + player.r){
        player.hp--;
        blitzShots.splice(i,1);
        continue;
      }
      if (s.x <-20 || s.x>width+20||s.y< -20 || s.y> height+20){
        blitzShots.splice(i,1);
      }
    }
    for(let i = playerShots.length -1; i>=0; i --){
      let ps = playerShots[i];
      ps.y += ps.vy;
      fill(82, 217, 118);
      noStroke();
      ellipse(ps.x,ps.y,ps.r*2);

      if (dist(ps.x,ps.y, blitz.x,blitz.y)<ps.r + blitz.r){
        blitz.hp--;
        playerShots.splice(i,1);
        continue;
      }
      if(ps.y <-20){
        playerShots.splice(i,1);
      }
    }
    fill(255,0,0)
    image(blitzEvil,blitz.x-50,blitz.y,140,140)
    fill(0,255,0)
    image(sprite,player.x-50,player.y-50,100,100)

  drawHealth(40,20,200,20, blitz.hp,blitz.maxHp, color(255, 155, 155),);
  drawHealth( 540,(560),200,20, player.hp, player.maxHp, color(82, 217, 118),);
  }
function drawFightThree(){
  background(220);
  textAlign (CENTER,CENTER)
  if (player.hp <=0){
 background(30,0,0)
  fill(191,69,69)
  textSize(70)
  text("Game Over", width/2, 300) 
  fill(255,255,255)
  textSize(32)
  text("Press R to Restart Fight", width/2,400)
    return;
  } else if ( nick.hp <=0){
   textStyle(NORMAL)
    nickFightBg.resize(800,0)
image(nickFightBg, 0,0)
    fill(0,0,0)
    nickKo.resize(400,0)
    image(nickKo,200,100)
    fill(255,255,255)
    textSize(50)
    text("You Defeated Big Nick!", width/2,80)
    textSize(40)
    text("Click to Continue\nYou Liberated Jollyland!", width/2,550)
    return;
  }
nickFightBg.resize(800,0)
image(nickFightBg, 0,0)
  if (keyIsDown('a') || keyIsDown('A')){
    player.x -= player.speed;
  }
  if (keyIsDown('d') || keyIsDown('D')){
    player.x += player.speed;
  }
  if (keyIsDown('w') || keyIsDown('W')){
    player.y -= player.speed;
  }
  if (keyIsDown('s') || keyIsDown('S')){
    player.y += player.speed;
  }
    player.x = constrain(player.x, player.r, width - player.r);
    player.y = constrain(player.y, player.r, height- player.r);
//bo move
    nick.x += nick.speedX;
    if(nick.x < nick.r || nick.x > width - nick.r){
      nick.speedX *= -1;
    }
//bo shoot
    shotCooldown--;
    if (shotCooldown <= 0){
      let angle = atan2(player.y - blitz.y, player.x - blitz.x);
      let speed = 4
      nickShots.push({
      x: nick.x,
      y: nick.y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      r:10,
      });
      shotCooldown = 15;
    }
    for (let i = nickShots.length - 1; i>=0; i--){
      let s = nickShots[i];
      s.x += s.vx;
      s.y += s.vy;
fill (255, 255, 255);
      noStroke();
      ellipse(s.x,s.y,s.r*2);

      if(dist(s.x,s.y, player.x, player.y) < s.r + player.r){
        player.hp--;
        nickShots.splice(i,1);
        continue;
      }
      if (s.x <-20 || s.x>width+20||s.y< -20 || s.y> height+20){
        nickShots.splice(i,1);
      }
    }
    for(let i = playerShots.length -1; i>=0; i --){
      let ps = playerShots[i];
      ps.y += ps.vy;
      fill(82, 217, 118);
      noStroke();
      ellipse(ps.x,ps.y,ps.r*2);

      if (dist(ps.x,ps.y, nick.x,nick.y)<ps.r + nick.r){
        nick.hp--;
        playerShots.splice(i,1);
        continue;
      }
      if(ps.y <-20){
        playerShots.splice(i,1);
      }
    }
    fill(255,0,0)
    image(nickBlast,nick.x-50,nick.y,150,150)
    fill(0,255,0)
    image(sprite,player.x-50,player.y-50,100,100)

  drawHealth(40,20,200,20, nick.hp,nick.maxHp, color(255, 155, 155),);
  drawHealth( 540,(560),200,20, player.hp, player.maxHp, color(82, 217, 118),);
  }

function drawHealth(x,y,w,h,hp, maxHp, healthColor, label){
  rectMode(CORNER)
  fill(0,0,0)
  noStroke();
  rect(x,y,w,h);

  let currentFill = map(hp, 0, maxHp, 0, w);
  fill(healthColor);
  rect(x,y,currentFill,h)
}


function drawWrap(){
  imageMode(CORNER)
  wrapBg.resize(800,0);
  image(wrapBg,0,0);
  rectMode(CENTER);
  let elapsed = millis()-startTime;
  let timeLeft = max(0, (timeLimit-elapsed));
  if (timeLeft === 0){
    timeUp = true;
  }
  fill(66, 61, 60);
  noStroke();
  rect(width/2, 300, width, 200);

  if (!timeUp){
    conveyOffset = (conveyOffset + conveySpeed) %70;
  }
  textFont(gameFont);
  fill(255)
  text("PRESENTS WRAPPED: "+ score +"",650,50 )
  stroke(217, 202, 202)
  strokeWeight(5)
  for (let x= conveyOffset; x < width; x+= 70){
   line(x,395,x,205)
  }
  if(!timeUp && frameCount % 120 === 0){
    makeBoxes();
  }
  
  for (let i = items.length -1; i>=0; i --){
    let item = items[i];
    if (!timeUp){
      item.x += conveySpeed;
    }
    noStroke();
    fill(48, 145, 61)
    imageMode(CENTER);
    image(present,item.x,item.y,200,200);
    if(item.hasBow){
      fill(255,0,0)
      image(bow, item.x + item.bowOffsetX, item.y + item.bowOffsetY,90,90);
    }
   if(!timeUp && item.x-item.w/2 > width){
     items.splice(i,1);
    }
  }
  if (!timeUp && elapsed >= 30000 && elapsed <= 35000){
    fill(255)
    textSize(32)
    text("This is kinda boring...", width/2,500)
  }
   if (!timeUp && elapsed >= 40000 && elapsed <= 45000){
    fill(255)
    textSize(32)
    text("I feel really detached from what I'm doing...", width/2,500)
  }
  if (!timeUp && elapsed >= 50000 && elapsed <= 55000){
    fill(255)
    textSize(32)
    text("I can't do this for the rest of my life!", width/2,500)
  }
  if (timeUp){
    fill(255)
    textSize(32)
    text("Press SPACE to reassess your career", width/2,500)
  }
}
 function makeBoxes(){
    items.push({
      x:-40,
      y: 300,
      w: 100,
      h: 100,
      hasBow: false,
      bowOffsetX: 0,
      bowOffsetY: 0,
    });
    
  }
function keyPressed(){
  if(gameState === "wrap" && timeUp){
    if(keyCode === 32){
      gameState = "act2"
    }
  } else if(gameState === "act2"){
    if(keyCode === 32){
      gameState = "act22"
    }
  } else if(gameState === "act22"){
    if(keyCode === 32){
      gameState = "act23"
    }
     } else if(gameState === "act23"){
    if(keyCode === 32){
      gameState = "act24"
    }
      } else if(gameState === "act24"){
    if(keyCode === 32){
      gameState = "act25"
    }
  }else if(gameState === "act25"){
    if(keyCode === 32){
      gameState = "tutorial2"
    }
    }else if(gameState === "tutorial2"){
    if(keyCode === 32){
      gameState = "bofight"
    }
  }else if(gameState === "act3"){
    if(keyCode === 32){
      gameState = "act32"
    }
    }else if(gameState === "act32"){
    if(keyCode === 32){
      gameState = "act33"
    }
    }else if(gameState === "act33"){
    if(keyCode === 32){
      gameState = "act34"
    }
    }else if(gameState === "act34"){
    if(keyCode === 32){
      gameState = "blitzfight"
    }
    }else if(gameState === "act4"){
    if(keyCode === 32){
      gameState = "act42"
    }
    }else if(gameState === "act42"){
    if(keyCode === 32){
      gameState = "act43"
    }
    }else if(gameState === "act43"){
    if(keyCode === 32){
      gameState = "act44"
    }
    }else if(gameState === "epilogue"){
    if(keyCode === 32){
      gameState = "title"
            boShots = [];
            blitzShots = [];
            nickShots = [];
        playerShots = [];
      timeUp = false
    }
    }else if(gameState === "act44"){
    if(keyCode === 32){
      gameState = "nickfight"
    }
  } else if(gameState === "bofight"){
    if(player.hp<=0){
      if (keyCode === 82){
        player = {
    x: width /2,
    y: height - 50,
    r: 20,
    speed: 5,
    hp: 5, 
    maxHp: 5,
};
bo = {
    x: width /2,
    y: 80,
    r: 90,
    speedX: 2,
    hp: 5, 
    maxHp: 5,
};
        boShots = [];
        playerShots = [];
      }
    }
    else if(bo.hp > 0 && player.hp >0){
      if(keyCode === 32 && shootClear === true){
        playerShots.push({
          x: player.x,
          y: player.y,
          vy: -9,
          r:10,
        })
        shootClear = false;
        return false
        //press = millis();
      }
    }
  }

else if(gameState === "blitzfight"){
    if(player.hp<=0){
      if (keyCode === 82){
        
    player = {
    x: width /2,
    y: height - 100,
    r: 20,
    speed: 5,
    hp: 5, 
    maxHp: 5,
};
blitz = {
    x: width /2,
    y: 50,
    r: 90,
    speedX: 4,
    hp: 7, 
    maxHp: 7,
};
        blitzShots = [];
        playerShots = [];
      }
    }
    else if(blitz.hp > 0 && player.hp >0){
      if(keyCode ==32 && shootClear === true){
        playerShots.push({
          x: player.x,
          y: player.y,
          vy: -9,
          r:10,
        })
        shootClear = false;
        return false
      }
    }
  }
  else if(gameState === "nickfight"){
    if(player.hp<=0){
      if (keyCode === 82){
    player = {
    x: width /2,
    y: height - 100,
    r: 20,
    speed: 5,
    hp: 5, 
    maxHp: 5,
};
nick = {
    x: width /2,
    y: 50,
    r: 90,
    speedX: 6,
    hp: 10, 
    maxHp: 10,
};
        nickShots = [];
        playerShots = [];
      }
    }
    else if(nick.hp > 0 && player.hp >0){
      if(keyCode ==32 && shootClear === true){
        playerShots.push({
          x: player.x,
          y: player.y,
          vy: -9,
          r:10,
        })
        shootClear = false;
        return false
      }
    }
  }

}
function mousePressed(){
    if(gameState === "bofight" && bo.hp<=0){
      gameState = "act3"
      player = {
    x: width /2,
    y: height - 100,
    r: 20,
    speed: 5,
    hp: 5, 
    maxHp: 5,}
    }

  if(gameState === "blitzfight" && blitz.hp<=0){
    gameState = "act4"
    player = {
    x: (width /2)+50,
    y: height - 100,
    r: 20,
    speed: 5,
    hp: 5, 
    maxHp: 5,}
  }
  if(gameState === "nickfight" && nick.hp<=0){
    gameState = "epilogue"
    replay = true;
    player = {
    x: width /2,
    y: height - 100,
    r: 90,
    speed: 5,
    hp: 5, 
    maxHp: 5,}
  }
if(gameState === "title"){
  gameState = "text"
  return;
}
  if(gameState === "text"){
    gameState = "tutorial1"
  } else if (gameState === "tutorial1"){
  items = [];
  score = 0;
  timeUp = false;
  startTime = millis();
  gameState = "wrap";
  } else if (gameState === "wrap"){
  if(timeUp)
   return;
  
  for(let i= items.length -1; i>=0; i--){
    let item = items[i];
    let hitX = abs(mouseX - item.x)< item.w/2;
     let hitY = abs(mouseY - item.y)< item.h/2;

    if(hitX && hitY && !item.hasBow){
      item.hasBow = true
      item.bowOffsetX = mouseX - item.x;
      item.bowOffsetY = mouseY - item.y;
      score++;
      break;
    }
  }
  }
}
     function keyReleased(){
       if(keyCode === 32){
         shootClear = true;
       }
     }



