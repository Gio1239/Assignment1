let fruits = "Apple, Banana, Grape, Mango, Orange";

console.log(fruits);

// 2. Print the length of a string
console.log(fruits.length);

// 3. Convert an entire string to uppercase
console.log(fruits.toUpperCase());

// 4. Convert an entire string to lowercase
console.log("Method toLowerCase:", fruits.toLowerCase());

// 4.1 Convert an entire string to LocaleLowerCase
console.log("Method toLocaleLowerCase:", fruits.toLocaleLowerCase());

// Convert the string into an **array of fruits**
console.log(fruits.split(","));

// Replace the string "Banana" with "Strawberry"
console.log(fruits.replace("Banana", "Strawberry"));

// Use a **ternary operator**
let findGrape = fruits.includes("Grape") ? "Grape is in the list" : "Grape is not in the list";
console.log(findGrape);
// Repeat the string 2 times
console.log(fruits.repeat( 2));