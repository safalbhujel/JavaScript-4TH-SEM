function displayMsg(){
    console.log("Hello Worlddfsfsf");
}


// 1 ways to Print in JavaScript
// console.log("Hello world");
// alert("mee");
document.write("this is document write");
//2 JavaScript Console API

/*
         console.log("Hello world", 4 + 6, "Another log");
         console.warn("This is warning");
         console.error("This is an error.")
         */
//3 JavaScript Variables
var number1 = 34;
var number2 = 56;

console.log("The sum of " + number1 + " and " + number2 + " is: " + (number1 + number2));

// 4 Data types in JavaScript
// Numbers
var num1 = 455; //are written in numbers
var num2 = 56.76; //are also written in numbers
console.log(num1, "&\n" , num2);
// Strings
var str1 = "This is a string"; //are written in double quotes
var str2 = "This is also a string"; //are also written in single quotes
console.log(str1, str2);

// Objects
var marks = {
  math: 85,
  science: 90,
  english: 88,
}; //are written in key-value pairs

console.log(marks);

// Booleans
var a = true;
var b = false;
console.log(a, b);

// Undefined
var und;
console.log(und);

var undefined;
console.log(undefined);
//null
var n = null;
console.log(n);

// Operators in JavaScript

// Arithmetic Operators
var a = 100;
var b = 10;
console.log("The value of a + b is: " + (a + b));
console.log("The value of a - b is: " + (a - b));
console.log("The value of a * b is: " + (a * b));
console.log("The value of a / b is: " + (a / b));

// Assignment Operators
var c = b;
c += 2; // c = c + 2;
c-= 2; // c = c - 2;
c*= 2; // c = c * 2;
c/= 2; // c = c / 2;
console.log(c);

// Comparison Operators
var x = 34;
var y = 56; 
console.log("Is x equal to y? " + (x == y));
console.log("Is x not equal to y? " + (x != y));
console.log("Is x greater than y? " + (x > y));
console.log("Is x less than y? " + (x < y));
console.log("Is x greater than or equal to y? " + (x >= y));
console.log("Is x less than or equal to y? " + (x <= y));

// Logical Operators
//Logical AND
console.log(true && true);
console.log(true && false);
console.log(false && true);
console.log(false && false);
// //Logical OR
console.log(true || true);
console.log(true || false);
console.log(false || true);
console.log(false || false);
// //Logical NOT
console.log(!true);
console.log(!false);
function simplify(a, b, c) {
  return (a + b * c) - a ;
}

var c = simplify(2,3,4);
console.log("The simplified value is: " + c);

// Function to calculate the area of a rectangle
function calculateArea(length, width) {
  return length * width;
}
var area = calculateArea(5, 10);
console.log("The area of the rectangle is: " + area);

// Function to calculate the factorial of a number
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}
var fact = factorial(5);
console.log("The factorial of 5 is: " + fact);

//conditional statements
// var age = 18;
// if (age < 18) {
//     console.log("You are a minor.");
// } else if (age >= 18 && age < 65) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a senior citizen.");
// }

// Looping statements

//for loop
// var arr = [1, 2, 3, 4, 5, 6 ,7, 8, 9, 10];
// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

// Array Smallest and largest
const numbers = [5, 2, 9, 1, 5, 6];
const smallest = Math.min(...numbers);
const largest = Math.max(...numbers);
console.log("The smallest number is: " + smallest);
console.log("The largest number is: " + largest);

// DOM manipulation
const element = document.getElementById("paragraph");
if (element) {
  element.innerHTML = "Hello, World!";
  element.style.fontSize = "20px";
  element.style.color = "red";
}

var parentEL = document.getElementById('parent');
if (parentEL) {
  console.log(parentEL.firstElementChild);
}

if (element) {
  element.innerHTML = "Hello, World!";
  element.style.color = "blue";
  element.style.fontSize = "20px";
}
console.log("DOM manipulation completed successfully.");