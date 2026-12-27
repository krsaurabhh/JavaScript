// Arrays Indices

let marks = [97, 82, 75, 64, 36];
console.log(marks);
console.log(marks.length); //Property

let heros = ["Ironman", "Thor", "Hulk", "Spiderman", "Antman"];
console.log(heros);

marks[0] = 99

// Looping over Arrays

// for loop
for (let idx = 0; idx < heros.length; idx++) {
    console.log(heros[idx]);
}

// for of

for (let hero of heros) {
    console.log(hero);
}

let cities = ["Delhi", "Pune", "Mumbai", "Hyderabad", "Gurgaon"];

for (let city of cities) {
    console.log(city);
}

// Practice Question

// For a given array with marks of students -> [85, 97, 44, 37, 76, 60]
// Find the average marks of the entire class.

let marks = [85, 97, 44, 37, 76, 60];

let sum = 0;

for (let value of marks) {
    sum += value;
}
console.log(sum);

let avg = sum / marks.length;
console.log(`Average marks of class = ${avg}`);

// For a given array with prices of 5 items -> [250, 645, 300, 900, 50]
// All items have an offer of 10% OFF on them. Change the array to store final price after applying offer.

let items = [250, 645, 300, 900, 50];
let i = 0;

// for (let value of items) {
//     let offer = value / 10;
//     items[i] = items[i] - offer;
//     // console.log(`value at index ${i} = ${value}`); i++;
//     console.log(`value after offer = ${items[i]}`); i++;
// }

for (let i = 0; i < items.length; i++) {
    let offer = items[i] / 10;
    items[i] -= offer;
}

console.log(items)

// Array Methods

let foodItems = ["Potato", "Apple", "Litchi", "Tomato"];

// Push(): add to end

foodItems.push("Chips", "Burger", "Paneer", "Mutton");

console.log(foodItems);

// Pop(): delete from end & return

foodItems.pop();
console.log(foodItems.pop());

// toString(): converts arrays to sring

console.log(foodItems.toString());

// Concat(): joins multiple arrays & reurns result

let marvel = ["Thor", "Spiderman", "Ironman"];
let dc = ["Superman", "Batman"];
let superheros = marvel.concat(dc);

console.log(superheros);

// unshift(): add to start [Works like Push() method]

marvel.unshift("Antman");
console.log(marvel);

// shift(): deleate from start & return [Works like Pop() method]

dc.shift("Superman")
console.log(dc);

// Slice(): returns a piece of array [no change in original array] 
// slice(startidx, endidx) [Format]

console.log(marvel.slice(1, 3));

// Splice(): change original array [add, remove, replace] 
// splice(startidx, delCount, newElement) [Format]

let arr = [1, 2, 3, 4, 5, 6, 7];

arr.splice(2, 2, 102, 102); // [add, del, replace]

// arr.splice(2, 0, 101); [add] 
// arr.splice(3, 1); [del]
// arr.splice(3, 1, 101); [replace]
console.log(arr);

// Practice Question

// Qs. Create an array to store companies -> "Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"

let company = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

// a. Remove the first company from the array
console.log(company.shift());

// b. Remove Uber & Add Ola in its place
console.log(company.splice(2, 1, "OLA"));

// c. Add Amazon at the end
console.log(company.push("Amazon"));