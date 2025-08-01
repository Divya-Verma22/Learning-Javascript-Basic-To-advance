let btn = document.querySelector("button");
btn.addEventListener("click", function(){
    console.log("random color");



})
btn.addEventListener("click", function(){
    let h3 = document.querySelector("h3");
    let randomcolor = getrandomcolor();
    h3.innerHTML = randomcolor;

    let div = document.querySelector("div");
    div.style.backgroundColor = randomcolor
    console.log("color update");



})


function getrandomcolor(){
    let red = Math.floor(Math.random()*255)
    let green = Math.floor(Math.random()*255)
    let blue = Math.random(Math.random()*255)
    let color = `rgb(${red}, ${green}, ${blue})`
    return color;
}


