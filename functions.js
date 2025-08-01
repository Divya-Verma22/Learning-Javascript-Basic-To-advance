function isadult(age) {
    if (age >= 18) {
        return "adult";
    }
    else {
        return "not"
    }
}


function getsum(n) {
    let sum = 0;
    for (let i = 0; i <= n; i++) {
        sum += i
    }
    return sum;
}



//question


let str = ["hii", "hello", "beautiful", "lady"];
function string(str) {
    let result;


    for (let i = 0; i < str.length; i++) {
        result += str[i];

    }
    return result;
}


//lexical scope 
function outerloop() {

    function nested() {
        console.log(x),
            console.log(y)
    }
    let x = 5;
    let y = 6; //hoisting 



    nested();
}

//globalscope
//block scope{
// }
//functionscope - scope in function onlyy
//lexical scope - used in nested scope just scope in under the outer loop 
// hoisting - used to use the var before declaring the functions 
// outer loop function can be used b inner function but vice versa cannt happen inner loop function cant be used by ouetr functuiiom

//function expression 
let hello = function (a, b) {
    return a + b;
}

hello = function () {
    console.log("radhe radhe")
}

//table
const table = function (n) {
    for (let i = n; i <= n * 10; i += n) {
        console.log(i);
    }
}
//high oreder expression
let odd = function (n) {
    console.log(!(n % 2 == 0));
}
let even = function (n) {
    console.log(n % 2 == 0);
}
function oddeven(request){
    if(request == "odd"){
      return function (n) {
            console.log(!(n % 2 == 0));
        }
        return odd;

    }
    else if(request == "even"){
      return function (n) {
            console.log(n % 2 == 0);
        }
        return even;

    }
    else{
        console.log("you are wrong");
    }


}

let request = "even";


//highorder

function mgreet(func, n){
    for(let i = 1 ; i<= n; i++){
        func();
    }

}



let greet = function(){
    // console.log("hello");
}

mgreet(greet,10);


//methods- action on object
const calculator = {
    num : 55,
    add: function(a,b){
        return a+b
    },
    sub:
    function(a,b){
        return a-b
    },
    mul:
    function(a,b){
        return a*b
    }
}

//methods 
const cal = {
    add(a,b){
        return a +b;
    }
}

//... questions
let arr = [12,54,78,98];
let newarr = [];

 function array(n){
    for(let i = 0; i<arr.length; i++){
        if(arr[i]>n){
            newarr.push(arr[i]);
        }
    }
    return newarr;

 }

 
