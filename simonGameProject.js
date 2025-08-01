let gameseq = [];
let userseq = [];







let started = false;
let level=0;
let btns = ["yellow", "red", "purple", "green"];

let h2 = document.querySelector("h2");


document.addEventListener("keypress", function(){
    if(started == false){
        console.log("game is started");
        started = true;

        levelup();
    }
}  )

function levelup(){
    userseq= [];
    level++;
    h2.innerText = `level ${level}`
    let randindex = Math.floor(Math.random()*3 );
    let randcolor = btns[randindex];
    let randbtn = document.querySelector(`.${randcolor}`);
    
    gameseq.push(randcolor)
    console.log(gameseq)
//    console.log(randindex)
//    console.log(randcolor);
//    console.log(randbtn);
    gameflash(randbtn); 
     
}


function gameflash(btn){
    btn.classlist.add("flash")
    
    setTimeout(function(){
        btn.classlist.remove("flash");
    },1000 )
}

function userflash(btn){
    btn.classlist.add("userflash")
    setTimeout(function(){
        btn.classlist.remove("userflash");
    },1000 )
}

function checkans(){
    // console.log( "current level : "+level)
  
    if(userseq[idx] == gameseq[idx]){
      if(userseq.length == gameseq.length){
       setTimeout(levelup,1000)
      }
    }
    else{
        h2.innerHTML = `game over! your score was <b> ${level} </b> <br> press any key to start`;
        document.querySelector("body").style.backgroundColor = "red"
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor= "white"
        },1000)
        reset();
    }
}

function  btnpress(){
   
   let btn = this;
   userflash(btn);

   usercolor = btn.getAttribute("id")
   console.log(usercolor)
   userseq.push(usercolor)

   checkans(userseq.length -1)
}

let allbtns = document.querySelectorAll(".btn")
for(btn of allbtns){
btn.addEventListener("click", btnpress);
}

function reset(){
    started = false;
    gameseq = [];
    userseq= [];
    level=0;
}