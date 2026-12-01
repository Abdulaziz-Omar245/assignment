// // function showMessage() {
// //   alert( 'Hello everyone!' );
// // }

// // showMessage();
// // showMessage();

// // function showMessage() {
// //   let message = "Hello, I'm JavaScript!"; // local variable

// //   alert( message );
// // }


// // FUNCTION ACCESSING OUTER VARIABLES
// let userName = "John";

// function showMessage() {
//     let message = "Hello, " +userName;
//     console.log(message)
// }
// showMessage()

// // MODIFYING USING FUNCTION

// let mainName = "John"

// function myMessage() {
//    let mainName = "Bob"

//     let message = "Hello, " +mainName
//     console.log(message)
//     // alert(message)
// }

// myMessage()

// // PARAMETERS
// function message (from, text) {
//     let names = from + ': ' + text
//     console.log(names)
// }
// message("Ann", "Hello")

// // DEFAULT PARAMETERS
// function greet (name, greeting ="Hello") {
//     let greetings = greeting + " " + name
//     console.log(greetings)
// }

// greet("Abdul")

// // USING ANOTHERFUNCTION()
// function anotherFunction() {
//     return "good morning"
// }

// function message (from, text = anotherFunction()) {
//     let names = from + ': ' + text
//     console.log(names)

// }
// message("Ann",)

// // RETURNING A AVALUE
// function sum(a,b) {
//     return a + b 
    
// }
// let result = sum(1,2)
// console.log(result)

// // // RETURN UNDEFINED 
// // function addNumbers(a,b) {
// //     return 
// //     // a+b; it WILL RETURN AN ERROR
// // }
// // let answer = sum(a+b)
// // console.log(answer)

// function addNumbers(a,b) {
//    return a + b
// }
// let addition = sum(3,2)
// console.log(addition)

// // REMAINDER%
// console.log(5 % 2);

// // EXPONENTIATION
// console.log(2 ** 3);
// console.log(3 ** 3)

// // EXPONENTIATION
// console.log(2**2);
// console.log(4 ** 4);

// // USING SQUARE ROOTS
// console.log(225 **(1/2))
// console.log(81 ** (1/2))

// // USING CUBE ROOT

// console.log(27 ** (1/3))



// //  UNARY 
// BINARY 
// remainder%
// exponentiation **
// && both conditions are true 
// || atleast one conditions is true
// ! 
// == equal
// === strict equal 
// !=not equal
// !=== strict not equal
// >gretater than
// < less than
// >= greater or equal
// <= less or equal

// Write JavaScript code to:
// 1. Create a variable called age and assign it the value 20.
// 2. Check whether age is greater than 18.
// 3. Check whether age is equal to the string "20" using strict equality.
// 4. Create a variable isStudent and assign it true.
// 5. Use ! to reverse the value of isStudent.
// 6. Create a function using => that accepts two numbers and returns their sum.
// 7. Check whether 10 is divisible by 2 using %.

const age = 20
if( age >18) {
    // console.log(true) 
} else {
    // console.log(false) 
    
}
 if (age ==="20" ) {
    console.log(true)
 }else {
    console.log(false)
 }
 const isStudent = true
 console.log(typeof isStudent)
console.log(!isStudent)

function sum(a, b) {
    return a + b
}
let result =sum(4,5)
console.log("adding two numbers", result )

console.log( "checking divisability", 11 % 2)


