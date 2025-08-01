let student = [
    {
        name: "rozy",
        marks: 91

    },
    {
        name: "rozy",
        marks: 74
    },
    {
        name: "divya",
        marks: 56
    }];

let nums = [2, 3, 4, 5, 6, 7];
let ans = nums.filter((el) => {
    return el % 2 == 0;
})

const data = {
    email: "dv900",
    pass: "abcsd"

}
const datacopy = { ...data, id: 123, country: "india" }; //spread



//rest function
function sum(...args) {
    return args.reduce((sum, el) => sum + el);
}

function min(...args) {
    return args.reduce((min, el) => {
        if (min > el) {
            return el;
        }
        else {
            return min;
        }
    })
}

//reduce 
Array = [2, 4, 6, 7, 1, 8]
let max = Array.reduce((max, el) => {
    if (max < el) {
        return el
    }
    else {
        return max;
    }
})
arry = [10,20,30,40,50];
let a = arry.every((el)=> el % 10 ==0)
console.log(a)

//reduce 
let min = arry.reduce((min,el)=>{
    if(min < el){
        return min;
    }
    else{
        return el;
    }
})
console.log(min)
//function
function getmin(nums){
    let min = nums.reduce((min,el)=>{
        if(min < el){
            return min;
        }
        else{
            return el;
        }
    })
    return min;

}
//destructure

