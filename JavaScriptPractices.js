// 1. VARIABLES
// - Declare a const for your birth year
const birthYear = 2003;

// - Declare a let for your current age
let age = 23;

// - Calculate and log how old you will be in 2030
let ageIn2030 = 2030 - birthYear;
console.log(ageIn2030);

// - Try to reassign the const - what happens?
// TypeError: Assignment to constant variable.




// 2.DATA TYPES
// - Create variables of each type: string, number, boolean, null, undefined
let myString = "str";
let myNumber = 2;
let myBoolean = false;
let myNull = null;
let myUnderfind;

// - Use typeof to log each variables type
console.log("myString is of type:", typeof myString);       // string
console.log("myNumber is of type:", typeof myNumber);       // number
console.log("myBoolean is of type:", typeof myBoolean);     // boolean
console.log("myNull is of type:", typeof myNull);           // object (!)
console.log("myUndefined is of type:", typeof myUndefined); // undefined

// - What does typeof null return? Why is this considered a bug?
console.log("typeof null returns:", typeof myNull);
// Because null represents “no value” or “empty,” not an object, 
// but typeof null returns "object" due to an old JavaScript implementation mistake.




// 3. ARRAYS
// - Create an array of 5 favorite foods
let foods = ["rice", "sushi", "burger", "chicken", "potato"];
console.log("Original foods", foods);

// - Add a new food to the end
foods.push("meatball")
console.log("After adding a food: ", foods);

// - Remove the first food
foods.shift();
console.log("After removing the first food: ", foods);

// - Find the index of a specific food
let index = foods.indexOf("sushi");
console.log("index of 'sushi': ", foods);

// - Use .map() to make all foods uppercase
let upper = foods.map(food => food.toUpperCase());
console.log("Foods in uppercase: ", foods);





// 4. OBJECTS
// - Create a student object with: name, age, courses (array), isEnrolled (boolean)
let student = {
    studentName: "Yunyi",
    studentAge: 23,
    courses: ["Math", "Chemistry"],
    isEnrolled: true
};

consloe.log("Original student object: ", student);

// - Add a new property for GPA
student.GPA = 4.0;
console.log("After adding GPA: ", student);

// - Access the second course in the courses array
console.log("Second course: ", student.courses[1]);

// - Use object destructuring to extract name and age
let { studentName, studentAge } = student;
console.log("Name: ", studentName);
console.log("Age: ", studentAge);





//5. FUNCTION
// - Write a function that takes two numbers and returns their sum
function sum(num1, num2) {
    return num1 + num2;
}

// - Rewrite it as an arrow function
const sum = (a, b) => a + b;

// - Write a function that takes an array and returns the largest number
function getLargest(arr) {
    return Math.max(...arr);
}

// - Write a function that takes a string and returns it reversed
function reverse(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}





// 6. Browser vs Node.js
// - List 3 differences between running JS in browser vs Node.js
// 1.Browser: interacts with HTML/CSS, Node: server-side, no HTML
// 2.Browser global object: window, Node global object: global
// 3.Browser has DOM & alert, Node has file system & server APIs

// - What is the window object? Is it available in Node?
// window: global object in browsers, not in Node

// - What is the global object in Node.js?
// In Node.js, the global object is called global.