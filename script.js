/*let a = "red";
let b = "blue";

let c = a;
a = b;
b = c;

console.log(a);
console.log(b);

let hour = 117;
if (hour >= 6 && hour < 12) {
  console.log("good morning");
} else if (hour >= 12 && hour < 18) {
  console.log("good afternoon");
} else {
  console.log("good evening");
}

let role;

// switch (role) {
//   case "guest":
//     console.log("Guest User");
//     break;

//   case "moderator":
//     console.log("Moderator User");
//     break;

//   default:
//     console.log("Unknown User");
// }

if (role == "guest") {
  console.log("Guest User");
} else if (role == "moderator") {
  console.log("Moderator User");
} else {
  console.log("Unknown User");
}

// Object
let person = {
  name: "Kenny",
  age: 25,
};
console.log(person);
console.log(person.age);
console.log(person["name"]);

console.log(
  "I am" + " " + person.name + " and I am " + person.age + " years old",
);
console.log(`I am ${person.name} and I am ${person.age} years old`);

// Arrays
let favouriteColor = ["black", "pink", "white"];

favouriteColor[3] = "green";
console.log(favouriteColor);
console.log(favouriteColor[1]);
console.log(favouriteColor.length);

// Functions
function greet(name) {
  console.log("Hello, World");
  console.log(`Hello, ${name}`);
}
greet("Kenny");
greet("Lucy");

// function to calculate a value
function square(number) {
  return number * number;
}

let zaram = square(3);
console.log(zaram);
console.log(square(2));

// For loop.   for(initialExpression; condition; increamentExpression)
for (let i = 0; i < 5; i++) {
  console.log("Zaram", i);
}

for (let i = 0; i <= 5; i++) {
  if (i % 2 !== 0) console.log(i);
}

// While Loop
let k = 0;
while (k <= 5) {
  if (k % 2 !== 0) console.log(k);
  k++;
}

// Do While
let l = 9;
do {
  if (l % 2 !== 0) console.log(l);
  l++;
} while (l <= 5);

// For-in (to iterate over the properties of an object or elements in an array. )
const identity = {
  name: "Ngozi",
  age: 12,
};
for (let key in identity) console.log(key, identity["name"]);

//For-of loops (itirate over arrays)

const hues = ["red", "orange", "yellow"];

for (let hue of hues) console.log(hues);

// Evercises
// 1
let digit = getMax(70, 22);
console.log(digit);

function getMax(a, b) {
  // if (a > b) return a;
  // return b;

  return a > b ? a : b;
}

// 2
console.log(isLandscape(600, 200));

function isLandscape(width, height) {
  return width > height;
}
// 3
// divisible by 3 ==> Fizz
// divisible by 5 ==> Buzz
// divisible by 3 & 5 ==> FizzBuzz
// not divisible by 3 or 5 ==> number input
// not a number ==> NaN

let output = FizzBuzz(20);
console.log(output);

function FizzBuzz(input) {
  if (typeof input !== "number") return "NaN";
  if (input % 3 === 0 && input % 5 === 0) return "FizzBuzz";
  if (input % 3 === 0) return "Fizz";
  if (input % 5 === 0) return "Buzz";

  return input;
}
// 4
// speedLimit 70

checkSpeed(130);

function checkSpeed(speed) {
  const speedLimit = 70;
  const kmPerPoint = 5;
  if (speed < speedLimit + kmPerPoint) {
    console.log("OK");
    return;
  }
  {
    const points = Math.floor(speed - speedLimit) / kmPerPoint;
    if (points >= 12) console.log("Licenced Suspended");
    else console.log("Point:", points);
  }
}

// 4 trial
checkLuggage(128);

function checkLuggage(weight) {
  const weightLimit = 120;
  const kgPerPoint = 2;

  if (weight < weightLimit + kgPerPoint) {
    console.log("Weight OK");
    return;
  }

  const point = Math.floor(weight - weightLimit) / kgPerPoint;
  if (point >= 5) console.log("Heavy Load Fee Required");
  else console.log("Point:", point);
}

// 5
showNumbers(10);

function showNumbers(limit) {
  for (let z = 0; z <= limit; z++) {
    // if (z % 2 === 0) console.log(z, "EVEN");
    // else console.log(z, "ODD");

    const message = z % 2 === 0 ? "EVEN" : "ODD";
    console.log(z, message);
  }
}

// 6

//falsy values: "", NaN, 0, false, null, undefined

const truthy = [1, 2, 5, "", true, null];
console.log(countTruthy(truthy));

function countTruthy(array) {
  let count = 0;
  for (let value of array) if (value) count++;
  return count;
}

//7

const movie = {
  title: "FE",
  realeaseYear: 2018,
  rating: 4.5,
  director: "kenny",
};
showProperties(movie);

function showProperties(object) {
  for (let key in object) {
    if (typeof object[key] === "string") {
      console.log(key, object[key]);
    }
  }
}

//8
console.log(sum(10));

function sum(limit) {
  let total = 0;

  for (let u = 0; u <= limit; u++) if (u % 3 === 0 || u % 5 === 0) total += u;

  return total;
}

//9
const marks = [70, 80, 80];
console.log(calculateGrade(marks));

function calculateGrade(marks) {
  const average = calculateAverage(marks);

  if (average < 60) return "F";
  if (average < 70) return "D";
  if (average < 80) return "C";
  if (average < 90) return "B";
  return "A";
}

function calculateAverage(array) {
  let sum = 0;
  for (let value of array) sum += value;

  return sum / array.length;
}

// 10
showStars(10);
function showStars(rows) {
  for (let row = 1; row <= rows; row++) {
    let pattern = "";
    for (let p = 0; p < row; p++) pattern += "*";
    console.log(pattern);
  }
}

//11

showPrimes(30);

function showPrimes(limit) {
  for (let number = 2; number <= limit; number++) {
    let isPrime = true;

    for (let factor = 2; factor < number; factor++) {
      if (number % factor === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) console.log(number, "prime");
  }
}
*/
