// Defining variables
// let age = 20;
let fullname = "Vishva U.";
let isFollow = true;
let a=5
let b=2
console.log("a**b=",a**b);
let age=10;
let res=age>=18?"adult":"not adult";
console.log(res);
// Logging values
console.log(isFollow);
console.log(age);
console.log(fullname);

// Different console methods
console.log("This is Vishu");
console.info("This is an info message");
console.warn("Alert from danger!");
console.error("This is an error message");
// Displaying objects as a table
const users = [
    { id: 1, name: "Alice", age: 19 },
    { id: 2, name: "Vishu", age: 20 },
    { id: 3, name: "Dhuvi", age: 17 },
];
console.table(users);

// Measuring loop execution time
console.time("Loop Timer");
for (let i = 0; i < 5; i++) { /* Simulated loop */ }
console.timeEnd("Loop Timer");

// Grouping console output
console.group("User Details");
console.log("Name: Alice");
console.log("Age: 20");
console.log("Price: $250");
console.groupEnd(); // Close the group

// Display an alert (corrected)
// alert("This is an alert!");

document.write("iam student of mu")

// document.getElementById("p1").innerHTML="dimpiya"

// Prompt user input
// let name = prompt("Enter your name:");
// console.log("Hello, " + name);
// console.clear();
