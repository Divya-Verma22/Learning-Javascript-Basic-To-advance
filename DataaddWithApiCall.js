// let url = "http://universities.hipolabs.com/search?name=";


// let btn = document.querySelector("button")
// btn.addEventListener("click", async ()=>{
// let country = document.querySelector("input").value;
// console.log(country)
// let college = await getcollege(country)
// show(college);

// })
// function show(college){
//     let list = document.querySelector("#list")
//     list.innerText= ""
//     for(col of college){
//         console.log(col.name)
//         let li = document.createElement("li")
//         li.innerText = col.name ;
//         list.appendChild(li)
//     }
// }


// async function getcollege(country) {
//     try{
//         let res = await axios.get(url + country)
//         return res.data
//     }
//     catch(e){
//         console.log(e)
//         return [];
//     }
// }

let url = "https://icanhazdadjoke.com/";
async function getjokes() {
    try{
        const config = { headers: { Accept : "application/json" }}
        let res = await axios.get(url, config);
        console.log(res.data)
    }
    catch(e){
        console.log(e)
    }
    
}