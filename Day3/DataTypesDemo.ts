/*
1) Premitive Data types (Built-i)
- Number
- String
- Boolean
- Null
- Undefined
- Any
- Union Type
- Void


2) Non-Premitive Data types (Objects)
- Array
- Class
- Function
- Interface
- Touple etc....
*/

// 1) NUMBER Type
// Represents both integer and floating point numbers
/*
let age:number=30;
let price=25.6;
let big=239489589384394;
console.log("Age: ",age);
console.log("Price: ",price);
console.log("Big: ",big);

console.log(typeof(age));
console.log(typeof(price));
*/

// 2) STRING Type
// Represents textual data

/*
1. SingleQuote
2. DoubleQuote
3. Backtick
*/

/*
let firstName:string="John";
let lastName:string='Kenedy';

//Hello John Kenedy

//let greeting:string="Hello",firstName,lastName;

//console.log("Hello", firstName, lastName)

let greetings:string=`Hello ${firstName} ${lastName}`;
console.log(greetings);
*/

// 3) BOOLEAN Type
// Represents true/false values
/*
let isStudent:boolean=true;
let hasJob:boolean=false;

console.log("Is student? ",isStudent);
console.log("Has job? ",hasJob);
*/

// 4) NULL & UNDEFINED Types
// Special types for absense of value
/*
let emptyValue:null=null;
let notAssigned:undefined=undefined;

console.log(emptyValue)
console.log(notAssigned)

let price:number;
console.log(price)
*/

// 5) ANY Type
// Loses TypeScript benefits
/*
let value:any="Welcome";
console.log(typeof(value));

value=100;
console.log(typeof(value));

value=true;
console.log(typeof(value));

console.log(value)
*/

// 6) UNION Type - Combine multiple types
/*
let id:number | string | boolean;

id="ABC123";
console.log(id)

id=1234;
console.log(id)

id=true;
console.log(id)

// 7) VOID Type - Used for functions that don't return anything

function show():void
{
    console.log("Welcome");
}
show();
*/

function sum(x:number,y:number):number
{
    return(x+y);
}
let res:number=sum(10,20);

console.log(res)