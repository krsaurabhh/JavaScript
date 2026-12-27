// String --> String is a sequence of characters used to represent text
// Strings are Inmutable in JavaScript

let str = "BoltEarth";

console.log(str[3]);

// Template Literals --> strings in JavaScript created using backticks (`) instead of single (') or double (") quotation marks

//String Interpolation --> To create string by doing substitution of placeholders [`string text ${expression} string text`]

let obj = {
    item: "pen",
    price: 10,
};

let output = `The cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);

// Escape Sequence Character --> Special character written using a backlash (\) followed by another character

let str2 = "bolt\nearth";
console.log(str2.length);
console.log(str2);

let str3 = "bolt\tearth";
console.log(str3);

// String Methods --> These are built-in functions to manipulate a string
let newstr = str.toUpperCase();
let newstr2 = str.toLowerCase();
console.log(newstr);
console.log(newstr2);
console.log(str.toUpperCase());
console.log(str.toLowerCase());

let trim = "   Saurabh    ";
console.log(trim.trim());

// Practice Q1
// Prompt the user to enter their full name. Generate a username for them based on the input. Start username with @, followed by their fulll name and ending with the full length.
// eg username = "saurabh", username should be "@saurabh07"

let fullName = prompt("Enter your Fullname without spaces");

let username = "@" + fullName + fullName.length;
console.log(username);
