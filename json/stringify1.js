// Purpose of JSON
// Storage of data
// Exchanging
// API Communication
// Data Conversion
// Web application

let student = {
    id: 101,
    name: "Aaryan",
    age: 20,
    department: "CSE",
    marks: 85
};

// Convert JavaScript object into JSON string
let jsonData = JSON.stringify(student);
console.log("JSON DATA: ");
console.log(jsonData);

// Convert the JSON string into JavaScript object
let studentData = JSON.parse(jsonData);

console.log("Student Details: ");
console.log("ID: " + studentData.id);
console.log("Name: " + studentData.name);
console.log("age: " + studentData.age);
console.log("Dept: " + studentData.department);
console.log("marks: " + studentData.marks);