// Arraw / Lamda Functions
/*
Lamda refers to anonymous function is programming
Lamda functions are a concise mechanism to represent functions
These functions are also as Arrow functions

There are 3 parts a Lamda function

1. Parameters - A function may optionally have parameters
2. The fat arrow notation / lamda notation (=>) - It is also called as the "goes to operator"
3. Statements - Represent the functions instruction set

Syntax:

    let variable = (parameters) =>
    {
        // block of code
    }

    variable();

*/

// Example 1: Arrow Function with no parameter and no return value
/*
let greet=(): void =>
{
    console.log("Hello TypeScript");
}
greet();
*/

// Example 2: Arrow Function with parameter and a return value
/*
let add=(a:number, b:number):number =>
{
    return a+b;
}
console.log(add(10,20));
*/

// Example 3: Arrow Function with Implicit return
/*
let add=(a:number, b:number): number =>a+b;
let multiply=(a:number, b:number): number =>a*b;

console.log(add(10,2));
console.log(multiply(10,2));
*/

// Example 4: Arrow Function with Optional parameters
/*
let displayDetails=(id:number, name:string, mailId?:string):void =>
{
    console.log("ID:", id);
    console.log("Name:", name);
    if(mailId !== undefined)
    {
        console.log("Email", mailId);
    }
}
displayDetails(23, "Sasi");
*/

// Example 5: Arrow Function with default parameters
/*
let calculateDiscount=(price:number, rate:number=0.50): void =>
{
    let discount:number=price*rate;
    console.log("Discount Amount", discount);
}
calculateDiscount(1000, 0.5);
*/

//Example 6: Arrow function with Rest parameters - multiple types
/*
 let findElements=(...elements:(number | string)[]):number =>
 {
    return elements.length;
 }
 let res= findElements(3,"John", 4, 5, "Sasi");
 console.log(res);
 console.log(findElements(10,20,30,40,50,60));
 console.log(findElements("sas", "Dev", "Ok", "ss"));
 */