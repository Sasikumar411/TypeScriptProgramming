//Super() - used to invoke immediate parent class constructor
//super - used to invoke immediate parent class method
//super - cannot be used to invoke the parent class property. (In Java it's possible)

class Parent
{
    num:number=10;

    constructor()
    {
        console.log("This is parent class constructor.");
    }

    display()
    {
        console.log("This is display method from parent class.");
    }
}

class Child extends Parent
{
    num:number=20;   //overriden

    constructor()
    {
        super();   //this will call parent class constructor (must be called)
        console.log("This is child class contructor.")
    }

    show()
    {
        console.log(this.num)
        console.log("This is show method from child class.")
    }

    //Overrided method
    display()
    {
        super.display()  //this will invoke parent class method
        console.log("This is display method from chld class.")
    }
}

let c1=new Child();
c1.show();
c1.display();