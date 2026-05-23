let gameseq=[];
let userseq=[];
let score=[];
let started=false;
let level=0;
let btns=["b1","b2","b3","b4"];
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    hideGameOverWarning();
    if(started==false){
    console.log("hello");
    started=true;
levelUp();}
})
function btnflash(btn){
    
    btn.classList.add("flash");
    setTimeout(function(){
          btn.classList.remove("flash");
    },280);
}
function uflash(btn){
    
    btn.classList.add("uflash");
    setTimeout(function(){
          btn.classList.remove("uflash");
    },280);
}

function levelUp(){
userseq=[];
level++;

h2.innerText=level;
let ranidx=Math.floor(Math.random()*3);
let rancolor=btns[ranidx];
let ranbtn=document.querySelector(`.${rancolor}`);

gameseq.push(rancolor);
console.log("game");
console.log(gameseq);
btnflash(ranbtn);
}

function check(indx){


if(gameseq[indx]==userseq[indx]){
if(userseq.length==gameseq.length){
    //console.log("r");
   setTimeout( levelUp(),1000);

}
}
else{
   // h2.innerHTML=`game over!Please Try Again<br><b>Your Score was ${level}`;
   let y=level;
   //console.log(y);
    score.push(level);
    let j=Math.max(...score);
     document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },150);
    
    let warningText = "";
    if (level==Math.max(...score)){
        warningText=`🎉 CONGRATULATIONS!!! 🎉<br>Your Score was ${j}<br>Press any key to start`;
        h2.innerHTML=`<b>CONGRATULATIONS!!!</b><br>Your Score was ${j}<br>Press any key to start`;
    }
    else{
        warningText=`Game over!<br>Your Score was ${y}<br>Highest score was ${j}`;
        h2.innerHTML=`Game over!Please Try Again<br><b>Your Score was ${y}</b><br> Highest score was ${j}`;
    }
    
    showGameOverWarning(warningText);
    reset();
}


}

function showGameOverWarning(message){
    let warningModal = document.getElementById("gameOverWarning");
    let warningText = document.getElementById("warningText");
    warningText.innerHTML = message;
    warningModal.classList.remove("hidden");
}

function hideGameOverWarning(){
    let warningModal = document.getElementById("gameOverWarning");
    warningModal.classList.add("hidden");
}

function btnpress(){
let btn=this;
console.log(btn);
uflash(btn);
usercolor=btn.getAttribute("id");
userseq.push(usercolor);
console.log(usercolor);
console.log(userseq);
check(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){

    btn.addEventListener("click",btnpress);
}
function reset(){

 gameseq=[];
  userseq=[];
 started=false;
 level=0;

}
