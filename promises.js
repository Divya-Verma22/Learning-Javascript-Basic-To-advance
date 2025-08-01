// function savetoDB(data, success, failure) {
//     let internetspeeed = Math.floor(Math.random() * 10) + 1;
//     if (internetspeeed > 4) {
//         success();
//     }
//     else {
//         failure();
//     }
// }
//callback hell
// savetoDB("apna college", () => {
//     console.log("saved1 data");
//     savetoDB("hello world", () => {
//         console.log("saved2 data");
//         savetoDB("rozy", () => {
//             console.log("saved3 data")
//         },
//             () => {
//                 console.log("saved3 not save")
//             })
//     }, () => {
//         console.log("saved1 not save")
//     }
//     )
// },
//     () => {
//         console.log("saved1 not save")
//     }
// )

