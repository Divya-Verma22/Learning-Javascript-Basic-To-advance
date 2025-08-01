//asychrous nature- js nature

//js is single threaded langagage
let level1 = setTimeout(() => {
    console.log("rozy"); //browser is doing waiting not js !! 
    //java and c++ nature of waiting and multithreading
}, 2000)

let level2 = setTimeout(() => {
    console.log("pagal"); //browser is doing waiting not js !! 
    //java and c++ nature of waiting and multithreading
}, 2000)

h1 = document.querySelector("h1");
function changecolor(color, delay , nextcolorchange){
    setTimeout(()=>{
        h1.style.color = color;
        if(nextcolorchange) nextcolorchange();
    },delay);

}


changecolor("red", 1000, ()=>{
    changecolor("orange", 1000, ()=>{
        changecolor("pink", 1000, ()=>{
//this is called callback hell
        })
    })
})

h1 = document.querySelector("h1");
function changecolor(color, delay) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            let rand = Math.floor(Math.random()*5)+1;
            if(rand>3){
                reject("reject the request")
            }

            h1.style.color = color;
            console.log(`color changed to ${color}`)
            resolve("color changed");
        }, delay)

    })

}
async function demo(){
    try{
        await changecolor("red", 1000)
        await changecolor("green", 1000)
        await changecolor("blue", 1000)
        await changecolor("pink", 1000)
        await changecolor("orange", 1000)
        await changecolor("purple", 1000)
        changecolor("brown ", 1000)
    }
    catch(err){
        console.log("errror caught")
        console.log(err)
    }
    let a = 5;
    let b = 7
    console.log( a + b)
   
}

changecolor("red", 1000)
    .then(() => {
        console.log("red color was completed")
        return changecolor("orange", 2000)
    })
    .then(() => {
        console.log("orange color was completed")
        return changecolor("green", 2000)
    })
    .then(() => {
        console.log("green color was completed")
        return changecolor("pink", 1000)
    })
    .then(() => {
        console.log("pink color was completed")

    })
    .catch(() => {
        console.log("this is catch")
    })