// Method overloading and constructor overloading in TypeScript

class Calculator
{
    //Constructor overloading
    constructor();   //default constructor
    constructor(a:number, b:number); //parameterized constructor

    constructor(a?:number, b?:number)
    {
        if(a!=undefined && b!=undefined)
        {
            console.log("Sum of a&b: ", (a+b))
        }
        else{
            console.log("Default constructor called....")
        }
    }

    //Method overloading

    add(a:number, b:number):number;
    add(a:number, b:number, c:number):number;

    add(a:number, b:number, c?:number):number
    {
        if(c!=undefined){
            return a+b+c;
        }
        else{
            return a+b;
        }
    }
    
}

//Usage
//Constructor overloading
let cal1=new Calculator();
let cal2=new Calculator(10,20);

//Method overloading
let sum1=cal1.add(15,10);
console.log("Adding 2 numbers: ",sum1)

console.log("Adding 3 numbers: ",cal2.add(10,20,30))

