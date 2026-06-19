//step1: Write a signatures of functions
//step2: Implement a function
//step3: Calling the function

//Example 1: Different parameter types(Data types)
/*
function getInfo(id:number):string;
function getInfo(id:string):string;

function getInfo(param:number | string):string
{
    if(typeof param=="number")
    {
        return(`User ID is ${param}`);
    }
    else{
        return(`User Name is ${param}`);
    }
}
console.log(getInfo(20));    //User ID is 20
console.log(getInfo("Sasi")); //User Name is Sasi
*/

//Example 2: Different number of paramters
/*
function add(a:number, b:number):number;
function add(a:number, b:number, c:number):number;

function add(a:number, b:number, c?:number):number
{
    if(c!==undefined){
        return a+b+c;
    }
    else{
        return a+b;
    }
}
console.log(add(10,20,3));
*/

//Example 3: Different return types
/*
function processInput(str:string):string
function processInput(num:number):number

function processInput(input:string | number): string | number
{
    if(typeof input=="string"){
        return input.toUpperCase();
    }
    else{
        return input*2;
    }
}
console.log(processInput("sasi"));
*/

// Example 4: 

function greet(name:string):string
function greet(age:number):string
function greet(isMarried:boolean):string

function greet(value:string | number | boolean):string
{
    if (typeof value ==="string")
        {
            return `Hello ${value}`;
        }
        else if(typeof value==="number")
        {
            return `You are ${value} years old`;
        }
        else{
            let res:string=value? "Married": "single";
            return res;
        }
}
console.log(greet("Sasi"));
console.log(greet(26));
console.log(greet(false));