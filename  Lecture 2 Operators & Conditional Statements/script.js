// Arithmetic Operators (+, -, *, /)

let a = 7;
let b = 6;

console.log("a + b", a + b);
console.log("a - b", a - b);
console.log("a * b", a * b);
console.log("a =", a, "& b =", b);

// Modulus (%)
console.log("a % b", a % b);

// Exponentuation (**)
console.log("a ** b", a ** b);

/* Unary Operators
Increment (++) 
Post [A++] -> Print First then Value changes 
Pre [++A] -> Value changes first then Print
Decrement (--) */

a++
b--

console.log(a);
console.log(b);

/* Assignment Operators
=, +=, -=, %=, **=
a += 1 -> a = a + 1 | b -= 1 -> b = b - 1 */

a += 3;
b -= 4;

console.log("a =", a);
console.log("b =", b);

/* Comparison Operators
Equal to ==             Equal to & type ===
Not equal to !=         Not Equal to & type !== 
>, >=, <, <= */

console.log("a==b", a == b);
console.log("a!=b", a != b);
console.log("a===b", a === b);
console.log("a!==b", a !== b);
console.log("a>b", a > b);
console.log("a>=b", a >= b);
console.log("a<b", a < b);
console.log("a<=b", a <= b);

/* Logical Operators
logical AND  &&
logical OR   ||
logical NOT  ! */

let c = 8;
let d = 7;
let cond1 = c > d;
let cond2 = c === 8;

console.log("cond1 && cond2", cond1 && cond2);
console.log("cond1 || cond2", cond1 || cond2);
console.log("!(8<7) = ", !(a === 8));

// Conditional Statements

// If Statement
let age = 26;

if (age > 18) {
    console.log("You can vote");
}

//Example 

let mode = "dark";
let color;

if (mode === "dark") {
    color = "black";
}

if (mode === "light") {
    color = "white";
}

console.log(color);

// If-else Statement

if (mode === "dark") {
    color = "white";
} else {
    color = "black";
}
console.log(color);

// Odd or Even
let num = 10;
if (num % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}

// Else-if statement

let map = "blue";
let page;

if (map === "dark") {
    page = "black";
} else if (map === "blue") {
    page = "blue";
} else if (map === "Pink") {
    page = "pink";
} else {
    page = "white";
}

console.log(page);

/* Ternary operators -> Simpler or compact if-else
condition ? true output : false output */

let man = 26;
let result = man >= 18 ? "adult" : "not adult";
console.log(result);

// Prompt

let number = prompt("enter a number");

if (number % 5 === 0) {
    console.log(number, "multiple of 5");
} else {
    console.log(number, "not a multiple of 5");
}

/* Write a code which can give grades to student according to these scores.
90 - 100, A
70 - 89, B
60 - 69, C
50 - 59, D
0 - 49, F */

let score = prompt("enter your score");
let grade;

if (score >= 90 && score <= 100) {
    grade = "A";
    // console.log("according to your score, your grade was", grade);
} else if (score >= 70 && score <= 89) {
    grade = "B";
    // console.log("according to your score, your grade was", grade);
} else if (score >= 60 && score <= 69) {
    grade = "C";
    // console.log("according to your score, your grade was", grade);
} else if (score >= 50 && score <= 59) {
    grade = "D";
    // console.log("according to your score, your grade was", grade);
} else if (score >= 0 && score <= 49) {
    grade = "E";
    // console.log("according to your score, your grade was", grade);
}
console.log("according to your score, your grade was", grade);

