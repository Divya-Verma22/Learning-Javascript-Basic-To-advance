//dom event  
let btns = document.querySelectorAll("button");
btn.addEventlistener("click", function(){
    console.log(this)
})
for(btn of btns){
    btn.onclick = sayhello;
    btn.onmouseenter = function() {
        console.log("you enter a button")
    };
    console.dir(btn)
btn.addEventListener("click", sayhello)
btn.addEventListener("dblclick",function(){
    console.log("you doubleclicked me")
})
}

function sayhello(){
    alert("say helo")
}