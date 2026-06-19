//Objects - object contains properties and behaviour
// Object contains variables & methods
// Object is collection of key and value pairs.

//Ex of objects and properties of objects:

//Employee - name, designation, salary, department --> Variables (properties)
//           bonus(), getEmpDetails, setDetails()  --> Methods (behaviour)

//student - name, sid, grade
        // getDetails(), setDetails()

// Different ways to create an object in JS/TS
// 1. Using 'object' type - Directly define the values for variable
// 2. Inline type Object - we also define the datatype of the keys (TS)
// 3. Using type aliases
// 4. Using the classes (JS ES16/TS)

// 1. Using 'object' type - Directly define the values for variable
// The TypeScript 'Object' type represents all values that are not primitive types

/*
let employee={
    name:"John", 
    age:30, 
    salary:50000, 
    job:"Engineer" 
};
*/

let employee={
    name:"John", 
    age:30, 
    salary:50000, 
    job:"Engineer", 

    getDetails:function(){
        //console.log(this.name,this.age,this.salary,this.job);
        return `${this.name}, ${this.age}, ${this.salary}, ${this.job}`
    }
}
console.log(typeof(employee)); //object

//Accessing an objects - approach-1 (using (dot notation))
console.log("-------using dot notation-------");

console.log("Name of the employee: ",employee.name);
console.log("Age of the employee: ",employee.age);
console.log(employee.getDetails());

//Accessing an objects - approach-2 (using bracket notation)
console.log("-------using bracket notation-------");

console.log("Details of the employee: ",employee["name"], employee["age"], employee["job"], employee["salary"]);
console.log(employee["getDetails"]());

//Modify the value in the object
employee.job="Manager";
console.log("Modifed job as a: ",employee.job);

console.log("==============================================================================================================================");
//2. Inline type Object - we also define the datatype of the keys (TS)

let student:{
    name:string,
    age:number,
    grade:string,

    getSummary: ()=>string
} =
{
    name:"Sasi",
    age:15,
    grade:"A+",
    getSummary: function()
            {
                return `${this.name} is ${this.age} years old and scored ${this.grade} grade`
            }
}
console.log(student.getSummary());
console.log(student.age);

let student1:{
    name:string,
    age:number,
    grade:string,

    getSummary: ()=>string
} =
{
    name:"Alex",
    age:18,
    grade:"B",
    getSummary:function()
    {
        return `${this.name} is ${this.age} years old and scored ${this.grade} grade`
    }
}
console.log(student1.getSummary());

console.log("==============================================================================================================================");
// 3. Using 'type' aliases :  allows creating a new name for an existing type

//Ex1:

type Product={
    name:string,
    price:number,

    getInfo:()=>string
};

let book1:Product=
{
    name:"Learn java",
    price:300,

    getInfo:function(){
        return `${this.name}, ${this.price}`
    }
}

let book2:Product=
{
    name:"Learn python",
    price:500,

    getInfo:function(){
        return `${this.name}, ${this.price}`
    }
}

let book3:Product=
{
    name:"Learn typeScript",
    price:650,

    getInfo:function(){
        return `${this.name}, ${this.price}`
    }
}

console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());

// Ex2: Intersection Types
type Personal={
        name:string,
        age:number
};
type Contact={
        email:string,
        phone:number
}

type Candidate = Personal & Contact & 
{
    getContactInfo: ()=>string;
}

let candidate: Candidate={
    name:"Scott",
    age:20,
    email:"abc@gmail.com",
    phone:12345,

    getContactInfo:function() {
        return `${this.name},${this.age},${this.email},${this.phone}`
    },
}
console.log(candidate.getContactInfo());


console.log("==============================================================================================================================");
// 4. Using the classes (JS ES16/TS)  (recommended)
//Class is the buleprint, which contains variables and methods

class Person{
    ssn:string;
    firstName:string;
    lastName:string;

constructor(ssn:string, firstName:string, lastName:string)
{
    this.ssn=ssn;
    this.firstName=firstName;
    this.lastName=lastName;
}


getFullName():string
{
    return `${this.firstName} ${this.lastName}`
}

getDetails():string
{
    return `SSN: ${this.ssn}, Name: ${this.getFullName()}`
}

}

//Object creation
let person1=new Person("1234543", "Sasikumar", "Pichairaj");
console.log(person1.getDetails());

let person2=new Person("2222222", "John", "Kennedy");
console.log(person2.getDetails());

let person3=new Person("9843927", "Alex", "the cage");
console.log(person3.getDetails());
