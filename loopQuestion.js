let arr = [1, 2, 3, 4, 5, 6, 2, 3];
let num = 2;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] == num) {
        arr.splice(i, 1) //splice start delete plus adding items
    }
}
//  console.log(arr)

let numb = 287152;
let count = 0;
let copy = numb;
while (copy > 0) {
    count++;
    copy = Math.floor(copy / 10);

}
// console.log(count);

let n = 287152;
let sum = 0;
let cop = n;
while (cop > 0) {
    digit = cop % 10;
    sum += digit;
    cop = Math.floor(cop / 10);
}
// console.log(sum)


//factorial of n 
let no = 5;
let factorial = 1;
for (let i = 1; i <= no; i++) {
    factorial *= i
}
// console.log(factorial);


//largest

let array = [2, 5, 10, 4, 2, 7, 1, 9];
let largest = 0;
for (let i = 0; i <= array.length; i++) {
    if (largest < array[i]) {
        largest = array[i];
    }
}
// console.log(largest);


//part-6

