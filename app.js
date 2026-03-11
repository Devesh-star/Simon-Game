  const buttons = document.querySelectorAll(".button");  
  const red = document.querySelector("#red");
  const green = document.querySelector("#green");
  const yellow = document.querySelector("#yellow");
  const blue = document.querySelector("#blue");
  const msg = document.querySelector(".msg")
  const baseColors = {
    red:   "#DD4B3E",
    green: "#3EDD4B",
    yellow:"#FFEA37",
    blue:  "#4B3EDD"
  };

  let gameArr = [];
  let userArr = [];
  let level = 0;
  let score = 0;
  let highScore = 0;
  let isPlayingSequence = false;
  const colorToNum = { red:0, green:1, yellow:2, blue:3 };

  function flashElement(el, flashColor) {
    const original = getComputedStyle(el).backgroundColor;
    el.style.backgroundColor = flashColor;
    setTimeout(() => {
      el.style.backgroundColor = original;
    }, 200);
  }

  const changeColorRed    = () => flashElement(red,    "#FF6F60");
  const changeColorGreen  = () => flashElement(green,  "#5EFF6F");
  const changeColorYellow = () => flashElement(yellow, "#FFF85B");
  const changeColorBlue   = () => flashElement(blue,   "#6F60FF");

  const changeColor = [changeColorRed, changeColorGreen, changeColorYellow, changeColorBlue];

  function showDefault(){
    msg.innerText = "Simon";
    msg.style.color = "white";
    msg.style.backgroundColor = "black";
  }

  function showWin(){
    msg.innerText = "You Won";
    msg.style.color = "black";
    msg.style.backgroundColor = "green";
    setTimeout(() => {
        msg.innerText = `Level ${level}`
        msg.style.backgroundColor = "black";
        msg.style.color = "white"
    },700)
  }

  function showLose(){
    msg.innerText = "You Lost";
    msg.style.color = "black";
    msg.style.backgroundColor = "red"
    setTimeout(() => {
        showDefault();
    },700)
  }

  function showLevel() {
    msg.innerText = `Level ${level}`
    msg.style.backgroundColor = "black";
    msg.style.color = "white"
  }

  function flashSequence() {
    isPlayingSequence = true;
    gameArr.forEach((num, i) => {
      setTimeout(() => {
        changeColor[num]();
        if (i === gameArr.length - 1) {
          setTimeout(() => (isPlayingSequence = false), 250);
        }
      }, i * 600);
    });
    if (gameArr.length === 0) isPlayingSequence = false;
  }

  function gameOver() {
    showLose();
    if(score>highScore){
        highScore = score;
    }
    score = 0;
    level = 0;
    gameArr = [];
    userArr = [];
    document.querySelector("#score").innerText = `Score: ${score}`
    document.querySelector("#high_score").innerText = `Highest Score: ${highScore}`

  }

  function check(idx) {
    if (userArr[idx] === gameArr[idx]) {
      if (userArr.length === gameArr.length) {
        showWin();
        setTimeout(nextLevel, 700);
      }
    } else {
      gameOver();
  }
}
  function UserClicks() {
    buttons.forEach((btn) => {
      btn.addEventListener("click", (evt) => {
        if (isPlayingSequence) return;
        const id = evt.currentTarget.id;
        const num = colorToNum[id];
        changeColor[num]();
        userArr.push(num);
        check(userArr.length - 1);
      });
    });
  }

  function nextLevel() {
    userArr = [];
    level++;
    gameArr.push(Math.floor(Math.random() * 4));
    flashSequence();
    showLevel(level);
    score = level - 1;
    document.querySelector("#score").innerText = `Score: ${score}`
    document.querySelector("#high_score").innerText = `Highest Score: ${highScore}`
  }

  function game() {
    UserClicks();
    nextLevel();
  }
game();