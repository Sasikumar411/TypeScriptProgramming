// Variable: container which can hold/store some data

// var, let, const

// Syntax: (keyword variableName :dataType = Value)
// EX: var age:number=30;
// EX: var age=30

//var age=30
//console.log(age)

// var  vs  let  vs  const
// ------------------------
/*
    1) Scope
    2) Declaration / Value Assignment
    3) Re-declaration
    4) Re-initialization / Re-assignment
    4) Hosting 
*/

// var - We do not use this in modern TS/JS. Avoid var because it has function scope and can lead to unexpected
// let - Use let when you need a variable that can change
// const - Use const when the variable value should not change

// 1) Scope - Accessible area (Functional Scope (var) & Block Scope(let, const))

// Example 1: var (Functional scope)

/*function varScope()
{
    if(true)
    {
        var msg="Hello world";
        //console.log(msg);
    }
    console.log(msg);
}

varScope();
*/

// Example 2: let and const (Block Scope)

/*function blockScope()
{
    if(true)
    {
        var msg="Hello world";
        const greet="Hello const";

        console.log(msg);
        console.log(greet);
    }
}
blockScope();
*/

// Example 3: 

/*function scopeDiff()
{
    if(true)
    {
        var num1=10;
        let num2=20;
        const num3=30;
        console.log(num1);
        console.log(num2);
        console.log(num3);
    }
     console.log(num1); // access - functional
     console.log(num2); // cannot access - block
     console.log(num3); // cannot access - block
}
scopeDiff()
*/

// 2) Declarion / Value Assignment

// Example 1: 'var' can be declared without initialization
/*var x;         //declaration
console.log(x) // undefined
x=30;          // initialization
console.log(x)
*/

// Example 2: 'let' can be declared without initialization
/*let y;         //declaration
console.log(y) // undefined
y=30;          // initialization
console.log(y)
*/

// Example 3: 'const' must be initialized at the time of declaration
//const z;     // incorrect
/*
const z=40;
console.log(z)
*/


// 3) Redeclaration
// var - it allows the re-declaration
// let and const - not allows the re-declaration (making code safer)

// Example 1: 'var' allows the re-declaration
/*var city="Chennai";
var city="New york";
console.log(city)
*/

// Example 2: 'let' not allowed re-declaration
/*let city="Chennai";
let city="US";
*/

// Example 3: 'const' not allowed re-declaration

// 4) Re-initialization / Re-assignment
// 'var' and 'let' - Re-assignment Allowed
// 'const' - Re-assignment not allowed (Only constants allowed - cannot change the value)

// Example 1: var allows re-assignment
/*
var age=30;
age = 25;
console.log(age)
*/
// Example 2: let allows re-assignment
/*
let age=30;
age = 25;
console.log(age)
*/

// 5) Hosting - var(Hosted with undefined)

/*
console.log(a); // undefined
var a=10;
console.log(a);
*/

// let and const(Hosted with not initialized)
/*console.log(a); // undefined
let a=10;
console.log(a);
*/