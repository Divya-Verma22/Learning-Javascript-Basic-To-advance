// let btn = document.querySelector("button")
// btn.addEventListener("click", function(event){
//     console.log(event);
//     console.log("button clicked")
// })

// let inp = document.querySelector("input");
// inp.addEventListener("keydown", function(){
    // console.log(event.key)
    // console.log(event.code)

    // console.log("key was pressed")
// })


// inp.addEventListener("keyup", function(){
//     console.log("key was pressed")
// })

let form = document.querySelector("form");
form.addEventListener("submit", function(){
    event.preventDefault();
//     console.dir(form)
    // let user = document.querySelector("#user");
    // let pass = document.querySelector("#pass");
    // console.log(user.value) // innertext is called value in input
    // console.log(pass.value)
    // alert(`${user.value} your pass is set to ${pass.value}`)
})



// let user = document.querySelector("#user")
// user.addEventListener("input", function(event){
//     event.preventDefault();
//     alert("okayy")
//     console.log(" input changed")
//     console.log("final value = " ,this.value)
// })

let inp = document.querySelector("#text")
// let p = document.querySelector("p")
// p.innerText = inp.value
inp.addEventListener("input", function(){
    console.log(inp.value)
})