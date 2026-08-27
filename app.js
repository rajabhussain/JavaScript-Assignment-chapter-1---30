// qustion 1

let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

for (let i = 0; i < cities.length; i++) {
    console.log(cities[i]);
}

// qustion 2

let temperature = 30;

if (temperature >= 30) {
    console.log("It is hot");
} else {
    console.log("It is normal");
}

// qustion 3

let firstName = "Muhammad";
let lastName = "Rajab";

console.log(firstName + " " + lastName);

// question 4

let price = 149.786;

console.log(price.toFixed(2));

// question 5

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}

// question 6

let age = Number(prompt("Enter your age:"));

console.log(age);
console.log(typeof age);

// question 7

let name = "muhammad rajab";

console.log(name.toUpperCase());

// question 8

for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i + " x " + j);
    }
}

// question 9

let number = [5, 12, 8, 15, 20, 7];

let count = 0;

for (let i = 0; i < number.length; i++) {
    if (number[i] > 10) {
        count++;
    }
}

console.log(count);

// question 10

let sentence = "I am learning JavaScript";

let position = sentence.indexOf("JavaScript");

console.log(position);

// question 11

let num = 5.7;

console.log(Math.round(num));
console.log(Math.floor(num));
console.log(Math.ceil(num));

// question 12

let randomNumber = Math.floor(Math.random() * 20) + 1;

console.log(randomNumber);

// question 13

let Number = "45.75";

let decimalNumber = parseFloat(Number);

console.log(decimalNumber);
console.log(typeof decimalNumber);

// question 14

let students = ["Ali", "Hassan", "Usman", "Bilal"];

let searchName = "Hassan";
let found = false;

for (let i = 0; i < students.length; i++) {
    if (students[i] === searchName) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Student found");
} else {
    console.log("Student not found");
}

// question 15

let score = 75;

if (score >= 80) {
    console.log("Excellent");
} else if (score >= 60) {
    console.log("Good");
} else if (score >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// question 16

let text = "JavaScript";

console.log(text[2]);
console.log(text[text.length - 1]);

// question 17

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

fruits.push("Peach");
fruits.unshift("Watermelon");

console.log(fruits);

// question 18

let Counting = [10, 20, 30, 40, 50];

Counting.pop();
Counting.shift();

console.log(Counting);

// question 19

let Students = ["Ali", "Ahmed", "Bilal", "Hassan", "Usman", "Zain"];

Students.splice(2, 2, "Rajab");

console.log(Students);

// question 20

let fullName = "Muhammad Rajab Hussain";

let newName = fullName.replace("Rajab", "Ahmed");

console.log(newName);


// question 21

let isLoggedIn = true;

if (isLoggedIn) {
    console.log("Welcome");
} else {
    console.log("Please login");
}


// question 22

let Age = 20;
let hasPermission = true;

if (Age >= 18) {
    if (hasPermission) {
        console.log("Access allowed");
    } else {
        console.log("Permission denied");
    }
} else {
    console.log("You are not old enough");
}


// question 23

let Numbers = [10, 20, 30, 40, 50];

for (let i = Numbers.length - 1; i >= 0; i--) {
    console.log(Numbers[i]);
}


// question 24

let mixedText = "HeLLo WoRLD JaVaScRiPt";

let lowerText = mixedText.toLowerCase();

lowerText = lowerText.replace("world", "students");

console.log(lowerText);


// question 25

let userNumber = prompt("Enter a number:");

let number1 = parseInt(userNumber);

if (number1 > 0) {
    console.log("Positive");
} else if (number1 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}


// question 26

let DecimalNumber = 45.75;

let stringNumber = DecimalNumber.toString();

console.log(stringNumber);
console.log(typeof stringNumber);


// question 27

let names = ["Ali", "Ahmed", "Bilal", "Hassan", "Usman"];

let Found = false;

for (let i = 0; i < names.length; i++) {
    if (names[i] === "Hassan") {
        Found = true;
        break;
    }
}

if (Found) {
    console.log("Found");
} else {
    console.log("Not Found");
}


// question 28

for (let i = 1; i <= 3; i++) {
    let stars = "";

    for (let j = 1; j <= 3; j++) {
        stars += "* ";
    }

    console.log(stars);
}


// question 29

let RandomNumber = Math.floor(Math.random() * 100) + 1;

console.log("Random Number:", RandomNumber);

if (RandomNumber > 50) {
    console.log("Number is greater than 50");
} else {
    console.log("Number is 50 or below");
}


// question 30

let Price = parseFloat(prompt("Enter the price:"));
let quantity = parseInt(prompt("Enter the quantity:"));

let totalPrice = Price * quantity;

console.log("Total Price:", totalPrice.toFixed(2));