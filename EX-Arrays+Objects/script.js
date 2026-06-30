

// 1️⃣ Create an array called "students".

// 2️⃣ Inside the array add 3 objects.

// Each object should contain:

// firstName
// age
// country
// skills (array)

// Example of skills:

// ["html", "css", "javascript"]
let students =[{firstName:"ahmed",age:20,country:"marokko",skills:["htm","css","js"]},
{firstName:"said",age:35,country:"france",skills:["sql","paython","laravel"]},
{firstName:"atika",age:33,country:"Saudi Arabia",skills:["Hair care","skin care","Makeup"]},
];

// 3️⃣ Display the whole array.
console.log(students);
// 4️⃣ Display:

// the first student's name
console.log(students[0].firstName);
// the second student's country
console.log(students[1].country);
// the third student's skills
console.log(students[2].skills);
// ---
// 5️⃣ Add a new skill to one student using:
students[0].skills.push("django");
console.log(students[0].skills);
// push()
// ---
// 6️⃣ Change the age of one student.
students[0].age =(22);
console.log(students[0].age);

// ---

// 7️⃣ Add a new property:
// isGraduated

// to one student.
students[0].isGranduated = true;
console.log(students[0]);

// 8️⃣ Remove one skill from one student.
students[0].skills.splice(0,1);
console.log(students[0].skills
    
);


// 9️⃣ Use:

// forEach()

// to display:

// student name
// student country
students.forEach(nom =>{
    console.log(nom.firstName+":" +nom.country);
    q
})

// 🔟 BONUS CHALLENGE 

// Create a new array called:

// adultStudents

// Use:

// filter()

// to keep only students older than 18.

// Display the final array. 
// ex1
alert ("welcom zakaria");
alert ("welcom sara");
alert ("welcom yassin");
    console.log("welcom student");

welcomStudent();
welcomStudent();
welcomStudent();
// EX2
function sayHello(firstName){
    console.log("hello " + firstName);
    
}
sayHello("zakaria");
sayHello("sara");
sayHello("yassine");
// EX3
function showSquare(number){
    let result = 5 * 5;
    console.log(result);
}
showSquare()
showSquare()
showSquare()