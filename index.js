"use strict";
//Basic Types
Object.defineProperty(exports, "__esModule", { value: true });
let age = 29;
let course = "TypeScript";
let lesson = true;
let x = false;
//arrays
let courses = ["JS", "CSS"];
let arr = [true, '123'];
let stringArr = [['a'], ['b']];
let testing = true;
//Toples
let person = ["John", 25];
let people = [
    ["Alex", 18],
    ["John", 25],
];
//Objects
let student = {
    name: "Addo",
    age: 14,
    isPassing: true
};
let student1 = {
    name: "Alex",
    age: 16,
    isPassing: false
};
let student2 = {
    name: "Emma",
    age: 6,
    isPassing: true
};
//Unions
let result = "John";
let johnisPassing = "failed";
//Type Assertion
let y = "Hello";
y = 22;
// Functions
function sum(num1, num2) {
    return num1 + num2;
}
sum(1, 2);
function greet() {
    console.log("Hello");
}
//Generics
function getFirstElement(arr) {
    return arr[0];
}
getFirstElement([1, 2, 3]);
getFirstElement(["1", "2"]);
getFirstElement([true, false]);
//Enums
var Grade;
(function (Grade) {
    Grade["freahmen"] = "First year student";
    Grade["sophmore"] = "Second year student";
    Grade["junior"] = "Third year students";
    Grade["Senior"] = "Fourth year student";
})(Grade || (Grade = {}));
function displayStudent(student) {
    const studentInfo = student.name + "\n" + student.age + "\n" + student.grade;
    document.body.innerHTML = studentInfo;
}
displayStudent({
    name: "Emma",
    age: 15,
    grade: Grade.sophmore
});
//# sourceMappingURL=index.js.map