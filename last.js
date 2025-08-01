// async 
//thess give promise
// async function greet(){
//     // throw "some random errror"
//     return "hello!!";
// }
// greet()
// .then((result)=>{
//     console.log("success")
//     console.log("accepted due to ", result)
// })


// .catch((err)=>{
//     console.log("failed")
//     console.log("rejected due to ", err)
// })
//await - async pause
function getnum(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let rand = Math.floor(Math.random()*10 )+ 1;
            console.log(rand)
            resolve();

        },1000)
    })
}

async function demo(){
    getnum();
    await getnum();
    await getnum();
    await getnum();
    await getnum();
    await getnum();
    await getnum();
}