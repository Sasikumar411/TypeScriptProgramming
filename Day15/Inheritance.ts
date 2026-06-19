//Inheritance
// A class can be reuse the properties and method of another class
// Inheritance is a mechanism where one class (child) can inherit the properties and methods of another class
// Inheritance allows you to reuse the functionality of an existing class without rewriting it

//Method overriding:
// A subclass / child class can provide a specific implementation of a method that is already defined in it's superlass
// The method must have the same name, return type, and parameter


//A ---- propertied + methods  (Parent class / Base class / Super class)
//B extends A ---- properties+methods (child class / derived class / sub class)

//Parent class
class Car
{
    name:string;
    color:string;
    model:string;

    constructor(name:string, color:string, model:string)
    {
        this.name=name;
        this.color=color;
        this.model=model;
    }

    start(){
        console.log("Car started...")
    }

    stop(){
        console.log("Car stopped...")
    }

    displayInformation(){
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}`);
    }
}

//Child class
class Honda extends Car
{
    year:number;

    constructor(name:string, color:string, model:string, year:number)
    {
        super(name,color,model);
        this.year=year;
    }

    //Method overriding
    start()
    {
        console.log("Honda started...")
    }

    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, YOM: ${this.year}`);
    }
}

class Maruti extends Car
{
    year:number;

    constructor(name:string, color:string, model:string, year:number)
    {
        super(name,color,model);
        this.year=year;
    }

    //Method overriding
    start()
    {
        console.log("Maruti started...")
    }

    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, YOM: ${this.year}`);
    }   
}
// Create Honda object
console.log("Printing Honda car info............");
let honda=new Honda("Honda", "White", "Honda City", 2010);
console.log(honda.name);
console.log(honda.color);
console.log(honda.model);
console.log(honda.year);
honda.start();  // called child class method (overrided)
honda.stop();
honda.yom();
honda.displayInformation();


//Create Maruti object
console.log("Printing Maruti car info............");
let maruti=new Maruti("Maruti NEXA", "Blue", "Baleno", 2012);
console.log(maruti.name);
console.log(maruti.color);
console.log(maruti.model);
console.log(maruti.year);
maruti.yom();
maruti.displayInformation();
maruti.start()
maruti.stop();

//Parent class variable is holding child class object
console.log("---------------------------")
let car:Car=new Honda("Honda", "Black", "Amaze", 2000);
car.displayInformation();
car.start();
