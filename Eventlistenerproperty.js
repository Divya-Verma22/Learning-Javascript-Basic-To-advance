// let p = document.querySelector("p");
// p.addEventListener("click",function(){
//     console.log("para is clicked!!")
// })
let p = document.querySelector("p");
let h1  = document.querySelector("h1");
let h3 = document.querySelector("h3");
let btn = document.querySelector("button");
function changecolor(){
    console.dir(this.innerText);
    this.style.backgroundColor = "blue";
}

btn.addEventListener("click", changecolor)
p.addEventListener("click", changecolor)
h1.addEventListener("click", changecolor)
h3.addEventListener("click", changecolor)

// let btn = document.querySelector("button")
// btn.addEventListener("click", function(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "blue";
// })