const std = {
    name : "rozy",  //function need this to acces the name & marks!!
    marka : 14,
    getans(){
        console.log(`${this.name} got ${this.marka} in english`);
    }
}

//try & catch!!
console.log("heeloo");
console.log("heeloo");
try{
    console.log(a);
} catch(err){
    console.log(err);
}
console.log("heeloo");
console.log("heeloo");
 

//arrow function 
let sum = (a,b) =>{
    console.log(a+b);  //single arugment dont need parthensis
}

//implicit arrow function
let mul = (a,b) => (a*b);

//single arugument
let cube = n => n*n*n;
let c = n => n*n*n;

//set timeout
console.log(" heyy there!!");
setTimeout( ()=>{
    console.log("rozy")
}, 4000);

console.log("thiss iss");

//set interval 
//exceute function again and again after the give interval time 
let id=setInterval(()=>{
    // console.log(" hello world")
}, 3000)

console.log(id);


//nots- this with arrow function
//function scope limited who is callling them 
// and arraow this function having lexical scope depend on who is calling there parents(global scope)
const student = {
    name : "rozy",
    marks : 122,
    prop: this, //global scope!!
    getname(){
        console.log(this)
        return this.name; //functionscope => info of std
    },
    getmarks : ()=>{
        console.log(this)
        return this.marks; //parentscope => globalscope

    },
    getinfo1 : function(){
        setTimeout(()=>{
console.log(this);     //student
        },2000)
    },
    getinfo2 : function(){
        setTimeout(function(){
            console.log(this);   //window

        },2000)
    }
}


//questions
let square = n => (n*n);
const sq = (n) =>{
    return n*n;
}

 let ids = setInterval(()=>{
    console.log("hello world")

},2000)

setInterval(()=>{
    clearInterval(ids)
},10000)