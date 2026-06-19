// if condition

/*

if(condition)
{

  //statements

}

*/

// Example 1: if the age is greater than or equal to 18, the message "You are eligible to vote." will be printed.
/*
let age:number=30;

if(age>=18)
{
    console.log("Eligible to vote.")
}



// Example 2: Print number is even or odd

let num:number=9;

if(num%2==0)
{
    console.log(`${num } Even number`)
}
else{
    console.log(`${num } Odd number`)
}

*/

// Example 3: Nested if else condition: Depending on the marks, display appropriate grade

/*
marks >= 90; Grade A
marks >= 75; Grade B
marks >= 60; Grade C

Grade D
*/

/*
let marks:number=99

if(marks>=90 && marks <=100)
{
    console.log(`${marks} Grade A`)
}
else if(marks>=75 && marks<90)
{
    console.log(`${marks} Grade B`)
}
else if(marks>=60 && marks<75)
{
    console.log(`${marks} Grade C`)
}
else{
    console.log(`${marks} Grade D-Fail`)
}

*/

// Example 4: Broswer selection
/*
let broswer:string="Firefox";

if(broswer==="Chrome")
{
    console.log("Browser is chrome")
}
else if(broswer==="Edge")
{
    console.log("Browser is Edge")
}
else if(broswer==="Firefox")
{
    console.log("Broswer is Firefox")
}
else if(broswer==="Safari")
{
    console.log("Browser is Safari")
}
else{
    console.log("Invalid browser")
}

*/

// Switch case statement

/*

switch (expression)
{
case value 1: statments;
            break;
case value 1: statments;
            break;
default : statements;

}
*/

// Example 5: Depending on the value of day, print the corresponding day of the week.
/*
let day:number=9;

switch(day)
{
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")
        break;
    case 4:
        console.log("Thursday")
        break;
    case 5:
        console.log("Friday")
        break;
    case 6:
        console.log("Saturday")
        break;
    case 7:
        console.log("Sunday")
        break;   
    default: console.log("Invalid week") 
}
    */

// Example 6: The switch case statement can also include an expression

let x:number=20, y:number=5;

switch(x-y)
{
    case 0: console.log("Result Zero"); break;
    case 5: console.log("Result is Five"); break;
    case 10: console.log("Result is Ten"); break;
    default: console.log("Result is something else!")
}