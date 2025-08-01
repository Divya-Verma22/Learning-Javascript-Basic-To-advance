// for(let i = 1; i<=15 ; i+=2){
//     // console.log(i);
// }

// //question

// for(let i = 2; i<=10 ; i+=2){
//     // console.log(i);
// }

// for(let i = 10; i>=2 ; i-=2){
//     // console.log(i);
// }

// let fav = "3 idiot";
// let guess = prompt("guess the favorite movie")
// while(( guess != fav)) {
//     if(guess = "quit"){
//         console.log("quit");
//         break;
//     }
// guess = prompt("try again")
// }
   
// if(guess == fav){
//     console.log( " you guess it right");
// }



//loops with array
// let heroes = [['a','b','c'],['d','e','f']];
// for(let i = 0; i< heroes.length; i++){
//     console.log(`list #${i}`)
//     for(j = 0; j<heroes[i].length ; j++){
//         console.log(heroes [i][j])
//     }
// }


// 



//for of loop;

// for(hero of heroes){
//     console.log(`list ${hero}`);
//     for(alp of hero){

//         console.log(alp);
//     }

// }



//to do app
let todo = [];
let req = prompt("enter the request");
while(true){
    if(req == "quit"){
        console.log("quitting app");
        break;
    }
    if( req == "list"){
        console.log("--------")
        for(let i =0; i< todo.length; i++){
            console.log(i, todo[i]);
        }  
        console.log("--------");
    }
    else if(req == "add"){
       let task= prompt("please ennter your task ");
        todo.push(task);
        console.log("task added");
    }
    else if(req == "delete"){
       let idx = prompt("eneter the task index ")
        todo.splice(idx, 1)
         console.log("task delete");
     }
     else{
        console.log(" wrong request")
     }
    req = prompt("enter the request");
   
}

// console.log(" heyy i am divya verma ")