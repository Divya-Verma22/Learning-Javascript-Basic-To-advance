//call stack -  
//synchrous nature
function one (){
return 1;
}
   
function two(){
    return one() + one()
}
function three(){
   let ans= two() + one();
   return ans   // call stack
}

three();

//asychrous nature- js nature

//js is single threaded langagage
setTimeout(()=>{
    console.log("rozy"); //browser is doing waiting not js !! 
    //java and c++ nature of waiting and multithreading
},2000)

setTimeout(()=>{
    console.log("pagal"); //browser is doing waiting not js !! 
    //java and c++ nature of waiting and multithreading
},2000)