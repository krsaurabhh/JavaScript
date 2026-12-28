// Function: Block of code tht performs a specific task can be invoked whenever needed

// Function Parameters are like local variables of function [Block Scope]

function myFunction(msg) {
  // Parameter -> input
  console.log(msg);
}

myFunction("Hello World"); // Argument

// Function -> 2 numbers, sum

function sum(x, y) {
  //local variable -> scope
  s = x + y;
  return s;
}

let val = sum(5, 5);
console.log(val);

// Sum Function
function sum(a, b) {
  return a + b;
}

// Multiplication Function
function multiplication(a, b) {
  return a * b;
}

// Arrow Function: Compact way of writing a function

// Modern JS
const arrowSum = (a, b) => {
  console.log(a + b);
  return a + b;
};

const arrowMul = (a, b) => {
  console.log(a * b);
  return a * b;
};

// Practice Question

// Create a function using the "function" keyword that takes a String as an argument & returns the number of vowels in the string.

function countVowels(str) {
  let count = 0;
  for (const char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;
}

// Create an arrow function to perform the same task.

const countVow = (str) => {
  let count = 0;
  for (const char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;
};

// forEach loop in Arrays [Method]

// arr.forEach(callBackFunction)
// CallbackFunction : Here, it is a function to execute for each element in the array
// *A callback is a function passed as an argument to another function.
// arr.forEach( (val) =>{
// console.log(val);
// })

let arr = [1, 2, 3, 4, 5];

arr.forEach(function printVal(val) {
  console.log(val);
});

// Arrow Function
let arr2 = ["Pune", "Delhi", "Mumbai"];

arr2.forEach((val, idx, arr2) => {
  console.log(val, idx, arr2);
});

// Practice Question

// For a given array of numbers, print the square of each value using the forEach loop.

let num = [2, 3, 4, 5, 6];

let calcSquare = (num) => {
  console.log(num * num); //num**2
};

nums.forEach(calcSquare);

// Map: Creates a new array with the results of some operation. The value its callback returns are used to form new array
// arr.map(callbackFnx(value, index, array))

let nums = [67, 52, 39];

nums.map((val) => {
  console.log(val);
});

let newArr = nums.map((val) => {
  return val * val;
});

// Filter: Creates a new array of elements that give true for a condition/filter.Eg: all even elements

let arr3 = [1, 2, , 3, 4, 5, 6, 7];

let evenArr = arr3.filter((val) => {
  return val % 2 === 0;
});

console.log(evenArr);

let oddArr = arr3.filter((val) => {
  return val % 2 !== 0;
});

console.log(oddArr);

// Reduce: Performs some operations & reduces the array to a single value. It returns that single value.

let arr4 = [1, 2, 3, 4, 5];

const output = arr4.reduce((res, curr) => {
  // res or previous
  return res + curr;
});

console.log(output); //15

let arr5 = [5, 6, 7, 8, 1, 2, 45, 8, 9];

const output2 = arr.reduce((prev, curr) => {
  return prev < curr ? prev : curr;
});

// Practice Question

// Qs. We are given array of marks of students. Filter our of the marks of students that scored 90+.

let marks = [97, 64, 32, 49, 99, 96, 86];

let toppers = marks.filter((val) => {
  return val > 90;
});

console.log(toppers);

// Qs. Take a number n as input from user. Create an array of numbers from 1 to n.
// Use the reduce method to calculate sum of all numbers in the array.
// Use the reduce method to calculate product of all numbers in the array.

let n = prompt("Enter a number: ");

let arr6 = [];

for (let i = 1; i <= n; i++) {
  arr6[i - 1] = i;
}

console.log(arr6);

let sum2 = arr6.reduce((res, curr) => {
  return res + curr;
});

console.log(sum2);

let factorial = arr6.reduce((res, curr) => {
  return res * curr;
});

console.log(factorial);
