
function savetodb(data){
    return new Promise((success, failure)=>{
        let internetspeeed = Math.floor(Math.random() * 10) + 1;
          if (internetspeeed > 4) {
               success("success!!: code suceess");
           }
           else {
               failure("failed!!: weak connection");
            }
    })
}
//promises then and catch
// let req = savetodb("rozzy").then(() => {
//     console.log("promises was resolved")
//     console.log(req)
// })
//     .catch(() => {
//         console.log("rejected")
//         console.log(req)
//     })}

//promises chaining - replace of callaback

savetodb("rozy")
    .then(() => {
        console.log("data1 saved");

        return savetodb("apna college");
    })
    .then(() => {
        console.log("data2 saved");

        return savetodb("divya");
    })
    .then(() => {
        console.log("data3 is solved")

    })
    .catch(() => {
        console.log(" promises was rejected")
    })

savetodb("rozy")
    .then((result)=>{
        console.log("data saved")
        console.log( "result : ",result)
        return savetodb("divya")

    })
    .then((result)=>{
        console.log("data2 saved")
        console.log("result : ",result)
        return savetodb("apna college");
    })
    .then((result)=>{
        console.log("data3 saved")
        console.log("result : ",result)
    })
    .catch((error)=>{
        console.log("data not saved")
        console.log("result : ",error)
    })
