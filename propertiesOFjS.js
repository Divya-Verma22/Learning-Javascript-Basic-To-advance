 let arr1 = [7,9,0,-2];
let n=3;
let mo = arr1.slice(0,n);
 console.log(mo); //correct

 let f = arr1.slice(-n)
 console.log(f);   //correct



let str = "  ";
if(str.trim() == ""){
    console.log("string is blank")
}
else{
    console.log("string is not blank")
}   //half

//question

let a = '      rozy     ';
console.log(a.trim());  //correct


//quesstion
let arr = ["q","d","e","f","s"];
let m = "s";
if(arr.indexOf(m) != -1){
    console.log("element found");
}
else{
    console.log('not found');
}

//question 
let so = "apNacoLLege";
let idx = 3;
if(so[idx] == so[idx].toLowerCase()){
    console.log("cheaacter is lwer ")
}
else{
    console.log(" not lowert")
}
