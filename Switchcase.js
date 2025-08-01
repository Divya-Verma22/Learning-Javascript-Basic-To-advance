let color = "green";
if(color == "red"){
    console.log("stop");


}else if( color == "yellow" ){
    console.log("slow ");
}
else if(color == "green"){
    console.log("let go");
}
else{
    console.log("not found");
}

// question 2
let size = "XL";
if(size=="XL"){
    console.log("price is Rs 250");

}
else if(size == "L"){
    console.log("price is Rs 200");

}
else if(size == "M"){

    console.log("price is Rs 100");
}
else{
    console.log("price is Rs 50");
}


alert("dangerous");
console.error("go back");
console.warn("warning")
console.log("heyy");
let firstname =prompt("enter your firstname");
let lastname =prompt("enter your lastname");
console.log(firstname+ " " + lastname)
   


quesstion
let day = 1;
switch(day){
    case 1: 
    console.log("Monday");
}
switch(day){
    case 2: 
    console.log("tueday");
}
switch(day){
    case 3: 
    console.log("wednesday");
}
switch(day){
    case 4: 
    console.log("thursday");
}
switch(day){
    case 5: 
    console.log("friday");
}
switch(day){
    case 6: 
    console.log("saturday");
}
switch(day){
    case 7: 
    console.log("sunday");
}



questions
let num = 20;
if(num%10==0){
console.log("good")
}
else{
    console.log("bad")
}


question
let name = prompt("enter your name ");
let age = prompt("enter your age");
alert( ` ${name} is ${age} years old`)


let quater = 4;
switch(quater){
case 1 : console.log("januray, febrary, march");
break;

case 2 : console.log("april, may, june");
break;
case 3 : console.log("july, aug, sept");
break;
case 4: console.log("oct, nov, dec");
break;
default:
console.log("no month left");
break;
}


//question
let str = "appellate";
if((str[0]== 'A'|| str[0]== 'a')&& (str.length>5)){
    console.log("str is golden");
}
else{
    console.log("str is not golden");
}


//question

let a = 32;
let b = 47852;
if((a%10)==(b%10)){
    console.log("this is matched");
}
else{
    console.log("not so");
}

a=2;
b=4;
c = 3;
if(a>b && a>c){
    console.log("a is largest");
}
else if (b>a && b> c){
    console.log("b is largest");
}
else{
    console.log("c is largest");
}