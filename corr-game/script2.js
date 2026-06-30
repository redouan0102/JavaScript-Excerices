
let students = [
   "Ahmed",
   "Sara",
   "Yassine",
   "Imane",
   "Omar"
];
let found = false;
for (let i= 0; i<students.length; i++) {
    console.log(students[i]);
    if (students [i]==="Imane") {
        found =true
    }
};
if (found) {
    console.log("student found");  
}
else{
    console.log("student not found");
}
