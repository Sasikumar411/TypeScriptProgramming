// Named Function: A function that is declared with a name
/*

function funtionName(parameter): returnType
{
// block of code
}

functionName();     // Calling / invoking the function

*/


// Example 1: Named function with no parameters and no return type
/*
function display(): void
{
    console.log("Welcome to TypeScript");
}

display();   // calling function
*/

// Example 2: Named function with parameters and return type
/*
function addNumbers(x:number, y:number): number
{
    return x+y;
}
 let res=addNumbers(10,15);
 console.log(res);
 */

 // Example 3: Named function with Rest parameters
 // Rest parameters don't restrict the number of values that you can pass to a function
/*
 function addNumbers(...nums:number[])
 {
    let i;
    let sum:number = 0;

    for(i=0; i<nums.length; i++){
        sum += nums[i];
    }

    console.log("Sum of the numbers", sum)
 }
 addNumbers(1,2,4,5,2,1)
 addNumbers(1,2,4)
 addNumbers(0,3)

 */

 //Example 4: Named function with Rest parameters - multiple types
/*
 function findElements(...elements:(number | string)[]):number
 {
    return elements.length;
 }
 let res= findElements(3,"John", 4, 5, "Sasi");
 console.log(res);
 console.log(findElements(10,20,30,40,50,60));
 console.log(findElements("sas", "Dev", "Ok", "ss"));
 */

 // Example 5: Named function with optional parameters
/*
function displayDetails(id:number, name:string, mailId?:string):void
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

// Example 6: Named function with Default Parameters
/*
function calculateDiscount(price:number, rate:number=0.50):void
{
    let discount:number = price*rate
    console.log("Discount amount: ", discount)
}
calculateDiscount(1000, 0.30); 
*/