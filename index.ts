//Basic Types

let age:number = 29
let course: string = "TypeScript"
let lesson: boolean = true
let x:any = false

//arrays
let courses: string[] =["JS", "CSS"]
let arr: any[] = [true, '123']
let stringArr: string[][] = [['a'], ['b']]
let testing: boolean = true


//Toples
let person: [string,number] = ["John", 25]
let people: [string,number][] = [
    ["Alex", 18],
    ["John", 25],
]

//Objects
let student: {
    name:string,
    age:number,
    isPassing: boolean
} = {
    name: "Addo",
    age:14,
    isPassing: true
}

//custom types
type Student = {
    name:string,
    age:number,
    isPassing: boolean
}

let student1: Student = {
    name: "Alex",
    age:16,
    isPassing: false
}

// Interface
interface Student1 {
    name:string,
    age:number,
    isPassing: boolean
}

let student2: Student1 = {
    name: "Emma",
    age:6,
    isPassing: true 
}

//Unions
let result: string | number = "John"

type isPassing = "passed" | "failed"
let johnisPassing: isPassing = "failed"

//Type Assertion
let y: any = "Hello"
y = <number> 22

// Functions
function sum(num1: number,num2: number): number{
    return num1 + num2

}
sum(1,2)

function greet(): void{
    console.log("Hello")
}


//Generics
function getFirstElement<ArrType>(arr: ArrType[]) {
  return arr[0];
}

getFirstElement<number>([1, 2, 3]);
getFirstElement<string>(["1", "2"]);
getFirstElement<boolean>([true, false]);


//Enums
enum Grade {
    freahmen = "First year student",
    sophmore = "Second year student",
    junior = "Third year students",
    Senior = "Fourth year student"
}

interface StudentObject {
    name: string,
    age?: number,
    grade: Grade
}
function displayStudent(student: StudentObject): void{
    const studentInfo: string = student.name + "\n" + student.age + "\n" + student.grade

    document.body.innerHTML = studentInfo


}

displayStudent({
    name: "Emma",
    age: 15,
    grade: Grade.sophmore
})