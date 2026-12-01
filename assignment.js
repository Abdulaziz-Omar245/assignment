// function showMessage() {
//   alert( 'Hello everyone!' );
// }

// showMessage();
// showMessage();

// function showMessage() {
//   let message = "Hello, I'm JavaScript!"; // local variable

//   alert( message );
// }


// FUNCTION ACCESSING OUTER VARIABLES
let userName = "John";

function showMessage() {
    let message = "Hello, " +userName;
    console.log(message)
}
showMessage()

// MODIFYING USING FUNCTION

let mainName = "John"

function myMessage() {
   let mainName = "Bob"

    let message = "Hello, " +mainName
    console.log(message)
    // alert(message)
}

myMessage()

// PARAMETERS
function message (from, text) {
    let names = from + ': ' + text
    console.log(names)
}
message("Ann", "Hello")

// DEFAULT PARAMETERS
function greet (name, greeting ="Hello") {
    let greetings = greeting + " " + name
    console.log(greetings)
}

greet("Abdul")

// USING ANOTHERFUNCTION()
function anotherFunction() {
    return "good morning"
}

function message (from, text = anotherFunction()) {
    let names = from + ': ' + text
    console.log(names)

}
message("Ann",)

// RETURNING A AVALUE
function sum(a,b) {
    return a + b 
    
}
let result = sum(1,2)
console.log(result)

// // RETURN UNDEFINED 
// function addNumbers(a,b) {
//     return 
//     // a+b; it WILL RETURN AN ERROR
// }
// let answer = sum(a+b)
// console.log(answer)

function addNumbers(a,b) {
   return a + b
}
let addition = sum(3,2)
console.log(addition)

// REMAINDER%
console.log(5 % 2);

// EXPONENTIATION
console.log(2 ** 3);
console.log(3 ** 3)

// EXPONENTIATION
console.log(2**2);
console.log(4 ** 4);

// USING SQUARE ROOTS
console.log(225 **(1/2))
console.log(81 ** (1/2))

// USING CUBE ROOT

console.log(27 ** (1/3))

