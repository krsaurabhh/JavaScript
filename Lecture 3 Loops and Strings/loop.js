// Loops
// For Loop

//Print 1 to 5
for (let i = 1; i <= 5; i++) {
    console.log("apna college");
}

// Calculate sum of 1 to 5
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum = sum + i;
}
console.log("sum =", sum);

// Infinite Loop --> A loop that never ends (Never write in coding)

// While Loop
let i = 1;
while (i <= 5) {
    console.log("i=", i);
    i++
}

//do-while loop --> Loop will run atleast 1 time
let t = 20;
do {
    console.log("Saurabh");
    t++
} while (t <= 10);

// for-of Loop --> Used for strings or arrays

let str = "Madhu";
let size = 0;
for (let value of str) {
    //iterator -> characters
    console.log("value =", i);
    size++
}
console.log("string size =", size);

// for-in Loop --> Used for objects or arrays
let student = {
    Name: "Saurabh",
    Age: 24,
    CGPA: 7.5,
    isPas: true,
}
for (let key in student) {
    console.log("key =", key, "value =", student[key]);
}

// Practice Q1 
// Prnt all even numbers from 0 to 100.
for (let e = 0; e <= 20; e++) {
    if (e % 2 == 0) { //even number
        console.log(e);
    }
    // else if (e % 2 !== 0) { //odd number
    //     console.log(e);
    // }
}

// Practice Q2
// Create a game where you start with any random game number. Ask the user to keep guessing th game number until the user enters correct value.
let gameNum = 25;

let userNum = prompt("Guess the game number : ");

while (userNum != gameNum) {
    userNum = prompt("You entered wrong number. Guess again :");
}
console.log("congratualation, you entered the right number");