// 1. Variable practice.
// Variable declarations
let name = "Edwin Muguro";
let age = 33;
const birthYear = 1993;

console.log("Name:", name);
console.log("Age:", age);
console.log("Birth Year:", birthYear);

typeof name; // string
typeof age; // number
typeof birthYear; // number

// let vs const
let score = 100;
score = 150; // Reassigning a new value to the variable 'score'
console.log("Updated Score:", score);

const area = 200;
area = 250; // This will throw an error because 'area' is a constant and cannot be reassigned
console.log("Area:", area);

// Exercise 1.
// 1. My Name - string
let name = "Edwin Muguro";

// 2. My age - number
let age = 33;

// 3. Whether I am a student - boolean
let isStudent = Boolean(false);

// 4. My favorite colors - array
let favoriteColors = ["blue", "black", "green", "white"];

// 5. Today's date - use new Date()
let today = new Date();

// Console.log each with a descriptive message
console.log("My name is: " + name);
console.log("I am " + age + " years old");
console.log("Am I a student? " + isStudent);
console.log("My favorite colors are: " + favoriteColors);
console.log("Today's date is: " + today);

// Exercise 2.
let firstName = "Edwin";
let lastName = "Muguro";

// Concatenation
let fullName = firstName + " " + lastName;

// Template literals (preferred)
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters.`;

// String methods
console.log("Full Name Uppercase: " + fullName.toUpperCase());
console.log("Full Name Lowercase: " + fullName.toLowerCase());
console.log("First character of firstName: " + firstName.charAt(0)); // This will show E
console.log("Does fullName include 'Edwin'? " + fullName.includes("Edwin"));

// log the template strings.
console.log(greeting);
console.log(message);

// Exercise 3: Comparison & Logical Operators.
// Comparison
console.log(5 > 3);    // true
console.log(5 < 3);    // false
console.log(5 === 5);  // true (strict equality)
console.log(5 == "5"); // true (loose equality - avoid!)
console.log(5 !== 3);  // true

// Logical
console.log(true && true);   // AND
console.log(true || false);  // OR
console.log(!true);          // NOT

// Challenge: Calculate and display.
// age in days (approximately)
let ageInDays = age * 365;
console.log("My Age in Days is approximately:", ageInDays);

// age in hours
let ageInHours = ageInDays * 24;
console.log("My Age in Hours is approximately:", ageInHours);

// The year I will turn 100
let currentYear = new Date().getFullYear();
let yearTurn100 = currentYear + (100 - age);
console.log("The year I will turn 100 is:", yearTurn100);

// Task 7: Functions.
// Excercise 1: Function declaration.
function greet(name) {
    return `Hello, ${name}!`;
}
// Call the function
console.log(greet("Edwin"));
console.log(greet("Muguro"));

// Function expression
const add = function(a, b) {
    return a + b;
};
console.log(add(5, 3));

// Arrow function
const multiply = (a, b) => a * b;
console.log(multiply(4, 6));

// Arrow function with body
const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};
console.log(divide(10, 2));
console.log(divide(10, 0));

// Exercise 2: Build These Functions
// 1. Function to calculate the area of a rectangle
function calculateArea(length, height) {
    return length * height;
}
console.log(calculateArea(5, 3));

// 2. Function to convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
console.log(celsiusToFahrenheit(0));
console.log(celsiusToFahrenheit(100));

// 3. isEven
function isEven(number) {
    return number % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(5));

// 4. getInitials(fullName)
function getInitials(fullName) {
    const names = fullName.split(" ");
    let initials = "";
    for (let i = 0; i < names.length; i++) {
        initials += names[i].charAt(0).toUpperCase();
    }
    return initials;
}
console.log(getInitials("Edwin Muguro"));

// 5. reverseString.
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("Edwin, Muguro!"));

// Exercise 3: Default Parameters
function greetUser(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greetUser("Edwin"));
console.log(greetUser());

// Build: A function calculateTip(bill, tipPercent = 15) that returns the tip amount.
function calculateTip(bill, tipPercent = 15) {
    return (bill * tipPercent) / 100;
}
console.log(calculateTip(100));

// Task 7.4: Control Flow.
function checkgrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}
console.log(checkgrade(95));
console.log(checkgrade(85));
console.log(checkgrade(72));
console.log(checkgrade(55));

Exercise 2: Switch Statement.
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "Invalid day number";
    }
}
console.log(getDayName(0));
console.log(getDayName(3));
console.log(getDayName(7));

// Exercise 3: Loops.
// For loop
for (let i = 0; i < 5; i++) {
    console.log("For Loop Iteration:", i);
}

// While loop
let count = 0;
while (count < 5) {
    console.log("While Loop Iteration:", count);
    count++;
}

// For of array
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log("For...of Loop Iteration:", color);
}

// programme to print numbers 1 to 100.
let numbers = "";
for (let i = 1; i <= 100; i++) {
    numbers += i + " ";
}
console.log(numbers);

// print only even numbers from 1 to 50.
let evenNumbers = "";
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        evenNumbers += i + " ";
    }
}
console.log(evenNumbers);

// FizzBuzz (print "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both).
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }