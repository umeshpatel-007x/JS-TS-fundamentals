// Variables & how to declare them
var name = "Umesh";

let city = "Mumbai";
city = "Pune";

const country = "India";

console.log(city);

// Hoisting behaviour with let const and var

console.log(a); // result: undefined, since with var its hoisted and initialised with undefined/
var a = 10;

// console.log(b); // result: ReferenceError
// let b = 20;

// console.log(c); // result: ReferenceError
// const c = 30;

// let and const are hoisted but not accessible before declaration due to the Temporal Dead Zone (TDZ).

// Arrow function

const sumOfNum = (a, b) => {
  return a + b;
};

// or

const sum = (a, b) => a + b;

// Loops in JS

// for loop
const data = [1, 2, 3, 4, 5];

for (let i = 0; i < data.length; i++) {
  console.log(i);
}

// while loop

while (data.length !== 0) {
  data.pop();
}

// do while loop

do {
  data.pop();
} while (data.length !== 0);

// for of loop
const colors = ["red", "yellow", "green"];

for (let color of colors) {
  console.log(color);
}

// for in loop
const bioData = { name: "umesh", age: 30 };

for (let bio in bioData) {
  console.log(bio);
  //results key like name and age

  console.log(bioData[bio]);
  //results value like umesh and 30
}

// Template literal

const a = 10;
const b = 20;

console.log(`Sum of a and b is ${a + b}`);

// Destructuring in Array/Objects

// Array Destructuring
const numbers = [10, 20, 30];

const [a1, b1, c1] = numbers;

console.log(a1);
console.log(b1);
console.log(c1);

//object desrcuturing
const user = {
  name: "Umesh",
  age: 30,
  city: "Mumbai"
};

const { name, age } = user;

console.log(name);
console.log(age);

// Spread and Rest

// Spread
const numberss = [1, 2, 3];
const copy = [...numberss];

console.log(copy);

// Rest
function sum(...numbers) {
  // it will look like [1,2,3]
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

sum(1, 2, 3);

// Callbacks, Promises

function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Goodbye");
}

greet("Umesh", sayBye);

// Resolving a promise
const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Data fetched successfully");
  }, 1000);
});

fetchData
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });

//Rejecting a promise

const getData = new Promise((resolve, reject) => {
  reject("Something went wrong");
});

getData.catch((error) => console.log(error));

// Promise chaining

function stepOne() {
  return Promise.resolve("Step 1 completed");
}

function stepTwo(message) {
  return Promise.resolve(message + "  Step 2 completed");
}

function stepThree(message) {
  return Promise.resolve(message + "  Step 3 completed");
}

stepOne()
  .then(stepTwo)
  .then(stepThree)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

// Async/await

// example for async function

async function greet() {
  return "Hello";
}

greet().then(console.log); // result: Hello. Always returns promise

async function fetchData() {
  // with await we can pause execution untill promise is resolved
  const data = await Promise.resolve("Data loaded");
  console.log(data);
}

// same example with try catch

async function fetchData() {
  try {
    const result = await Promise.reject("API error");
    console.log(result);
  } catch (error) {
    console.error("Error:", error);
  }
}

// Classes in JS

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

const user1 = new Person("Umesh", 28);

console.log(user1.name);
console.log(user1.greet());

// Inheritence

class Employee extends Person {
  constructor(name, age, role) {
    super(name, age);
    this.role = role;
  }

  getRole() {
    return this.role;
  }
}

const emp1 = new Employee("Umesh", 30, "Developer");

console.log(emp1.name);
console.log(emp1.greet());
console.log(emp1.getRole());
