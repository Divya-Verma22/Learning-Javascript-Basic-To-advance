let btn = document.querySelector("button");

let url = "https://catfact.ninja/fact";
let url2 = "https://dog.ceo/api/breeds/image/random"
btn.addEventListener("click", async ()=>{
   let link = await getimg();
//    console.log(link)
let img = document.querySelector("#result");
img.setAttribute("src" , link)
console.log(link)

//   let fact =  await getfacts();
//   console.log(fact)
//   let p = document.querySelector("#result")
//   p.innerHTML = fact;

})
async function getimg() {
    try{
        let res = await axios.get(url2)
     return res.data.message
    }
    catch(e){
        console.log("error ---", e)
        return "/"
    }
    

    
}