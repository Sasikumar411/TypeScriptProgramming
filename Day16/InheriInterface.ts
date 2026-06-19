//Ex:1
/*
//Parent interface
interface Animal
{
    name:string;
}

//child interface
interface Dog extends Animal
{
    color:string;
}

//Implementation of child interface
let myDog:Dog={
    name:"Puppy",
    color:"Black"
}

console.log(myDog.name, myDog.color);
*/

//Ex:2
// Class can extends another class
// Interface can extends another interface

//Class can Implements interface

interface Animal
{
    name:string;
    sound():void;
}

class Dog implements Animal
{
    name: string;
    static color:string="White";

    constructor(name:string,color:string)
    {
        this.name=name;
    }
    sound(): void {
        console.log("Dog is barking");
    }
}

let pet=new Dog("Tommy","While");
console.log(pet.name);
console.log(Dog.color);
pet.sound()