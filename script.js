// let student1 = {
//    id: 1,
//    name: "John",
//    age: 20,
//    email: "john@gmail.com",
//    course: "JavaScript",
//    marks: 75
// };
// console.log(student1.name)
// console.log(student1.email)

// //  UPDATING STUDENTS MARK
// student1.marks = 85;
// console.log(student1.marks)
// student1.gender= "Male"
// console.log(student1.gender)

// student1.getDetails = function() {
//     return student1.name + " " + student1.course
// }
// console.log(student1.getDetails());

// let student2 = {
//      id: 2,
//    name: "Mary",
//    age: 21,
//    email: "mary@gmail.com",
//    course: "Python",
//    marks: 85
// }

// let student3 = {
//      id: 3,
//    name: "Abdul",
//    age: 19,
//    email: "abdul@gmail.com",
//    course: "HTML",
//    marks: 78
// }
// // ARRAY

let students = [
  { id: 1, name: "John", age: 20, marks: 75, course: "JavaScript" },
  { id: 2, name: "Mary", age: 22, marks: 45, course: "HTML" },
  { id: 3, name: "Peter", age: 19, marks: 85, course: "CSS" },
];
console.log(students);

// students.forEach(function(student) {
//     console.log( "using for each",  students)
// })

// students.push({
//     id: 6,
//     name: "James",
//     age: 20,
//     marks: 90,
//     course: "Python"
// });
// console.log( "adding students",  students)

// students.pop()
// console.log( "removing students", students)

// // USING MAP

// let studentNames = students.map(function(student) {
//     return student.name
// })

// console.log( "names of student", studentNames)

// // FILTER

// let passedStudents = students.filter(function(student) {
//     return student.marks >= 50;
// })
// console.log( "student who passed" , passedStudents)

// // USING ID
// let foundStudents = students.find(function(student) {
//     return student.id === 2;
// })
// console.log("finding students using id", foundStudents)

// // USING REDUCE
// let totalMarks = students.reduce(function(total,student) {
//     return total + student.marks
// },0)
// console.log("getting total marks", totalMarks)
// //  CALCULATION AVERAGE MARKS
// let averageMarks = totalMarks / students.length
// console.log("getting average marks",averageMarks)

// // OPERATORS
// let student = {
//     name:"John",
//     age: 20,
//     marks: 75
// }

// let passed = student.marks >= 50;
// console.log(passed)

// // ASSIGNING GRADE

// // let grade;
// if (student.marks >= 80 && student.marks <= 100) {
//     grade = "A"
// } else if (student.marks >=70 ) {
//     grade = "B"
// } else if (student.marks >= 60 ) {
//     grade = "c"
// } else if (student.marks >= 50 ) {
//     grade = "D"
// } else if ( student.marks <= 50 ) {
//     grade = "E"
// }
// console.log("getting grade",  grade)

// // SCHOLARSHIP
// let studentObject = {
//      id: 3,
//    name: "Abdul",
//    age: 19,
//    email: "abdul@gmail.com",
//    course: "HTML",
//    marks: 78
// }

// let scholarship = student.marks >= 80 && student.age >= 18;
// console.log(scholarship)

// // SEARCH VALIDATION

// let validateName = student.name != "";
// console.log("check the boolean value" , validateName)

// // USING REMINDER
// // let studentId = 3
// // if (studentId % 2 == 0) {
// //     console.log("Even")
// // } else {
// //     console.log("Odd")
// // }

// let studentId = 2;

// if (studentId % 2== 0) {
//     console.log("Even")
// } else {
//     console.log("Odd")
// }

// // console.log(5%2)
// // console.log(4%2)

// // FUNCTIONS

// // create an array where we will store the student object
// let pupils = []

// // create a function that will contain student object
// function registerStudents(name,age,email,marks,course) {
//      let student = {
//         id:pupils.length + 1,
//         name: name,
//         age: age,
//         email: email,
//         marks: marks,
//         course: course
//      };
//      pupils.push(student)
// }
// registerStudents("John",20,"john@gmail.com", 75, "Javascript")
// registerStudents("Mary",22,"mary@gmail.com",85,"Python")
// registerStudents("Abdul",22,"abdul@gmail.com",80,"HTML")
// console.log(pupils)

// // CREATING A FUNCTION CALCULATE AVERAGE
// function calculateAverage() {
//     let total = 0;
//     pupils.forEach(function(student) {
//         total = total + student.marks
//     })
//     return total / pupils.length
// }
// console.log(calculateAverage())

// function calculateGrade(marks) {
//     if (marks >= 80) {
//         return "A"
//     }else if (marks >=70) {
//         return "B"
//     } else if ( marks >=60) {
//         return "C"
//     }else if (marks >=50) {
//         return "D"
//     }else if (marks <50) {
//         return "E"
//     }
// }
// console.log(calculateGrade(49))

// function deleteStudent(id) {
//     let index = pupils.findIndex(function(student) {
//         return student.id === id
//     })
//     if (index !== -1) {
//         pupils.splice(1,1)
//     }
// }
// deleteStudent(2)
// console.log(pupils)
function displayStudents(studentlist = students) {
  let studentBody = document.getElementById("studentBody");

  studentBody.innerHTML = "";

  studentlist.forEach((student) => {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${student.id}</td>
        <td><img src="${student.photo}" class="student_photo"></td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.marks}</td>
        <td class="${student.marks >= 50 ? "passed" : "failed"}">
        ${student.marks >= 50 ? "Passed" : "Failed"}
        </td>   
        <td>${student.action}</td>
        <Img src="icons8-edit-pencil-24.png" alt="Edit">
        <img src="icons8-delete-16.png alt="Delete onclick="deleteStudent(${student.id})">
        </td>
        
        `;
    studentBody.appendChild(row);
  });
}

function updateStatistics() {
  let total = students.length;
  let totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
  let average = totalMarks / total;

  let passed = students.filter((student) => student.marks >= 50).length;

  let failed = students.filter((student) => student.marks < 50).length;

  document.getElementById("totalStudents").textContent = total;
  document.getElementById("averageMarks").textContent =
    average.toFixed(1) + "%";
  document.getElementById("passedStudents").textContent = passed;
  document.getElementById("failedStudents").textContent = failed;
}
function searchStudents() {
  let searchValue = document.getElementById("searchinput").value;
  searchValue = searchValue.toLowerCase();

  let filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchValue),
  );
  displayStudents(filteredStudents);
}
document
  .getElementById("searchinput")
  .addEventListener("input", searchStudents);

function registerStudents() {
  console.log("Register function is running!");
  let name = document.getElementById("studentName").value;
  let email = document.getElementById("email").value;
  let course = document.getElementById("course").value;
  let marks = document.getElementById("marks").value;

  let student = {
    id: students.length + 1,
    name: name,
    age: Number(age),
    email: email,
    course: course,
    marks: Number(marks),
  };
  students.push(student);
  // console.log(students);

  displayStudents();
  updateStatistics();
  document.getElementById("registrationForm").reset();
}
document
  .getElementById("registrationForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    registerStudents();
  });

function deleteStudent(id) {
  let index = students.findIndex((student) => student.id === id);
  students.splice(index, 1);

  displayStudents();
  updateStatistics();
}

fetch("https://dummyjson.com/users?limit=10")
  .then((response) => response.json())
  .then((data) => {
    students = data.users.map((user) => ({
      id: user.id,
      name: user.firstName + " " + user.lastName,
      age: user.age,
      email: user.email,
      photo: user.image,
      course: "JavaScript",
      marks: 75,
    }));

    displayStudents();
    updateStatistics();
  })
  .catch((error) => console.log("Error:", error));
