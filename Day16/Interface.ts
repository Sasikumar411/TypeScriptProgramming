/*
 1. An interface in TypeSAcript is a way to define the structure of an object
 2. It tells the compiler what properties and types an object should have
 3. It's like a bluprint for objects

Abstarct methods: We only have inside the interface is signature of the methods(there is no implementation)


interface InterfaceName
{
properties
abstract methods    
}

1. Regular properties
2. Optional properties
3. Readonly properties & function types
4. Extending interfaces
5. Class implements interface
*/

//Ex1: Basic interface

//Structure
interface Person
{
    name:string;
    age:number;
}

//Declaration
let student:Person={
    name:"John",
    age:30
}

console.log(student.name);
console.log(student.age);

console.log(student);

//Ex2: Optional properties (?)
interface Employee
{
    eid:number;
    name:string;
    department?:string;  //Optional property
}

let emp:Employee={
    eid:201,
    name:"Alex",
}

let emp1:Employee={
    eid:202,
    name:"John",
    department:"Sales"
}
console.log(emp.eid,emp.department,emp.name);
console.log(emp1.eid,emp1.department,emp1.name);

//Ex3: Readonly property
interface Book
{
    title:string;
    readonly isbn:string;

    displayInfo():void;  //abstarct method
}

let b1:Book={
    title:"Learn Java",
    isbn:"123-abc",

    displayInfo()
    {
        console.log("Title: ", b1.title);
        console.log("ISBN: ",b1.isbn)
    }
}

b1.displayInfo();

console.log("After changing values....");
b1.title="Learn Python";
b1.displayInfo();