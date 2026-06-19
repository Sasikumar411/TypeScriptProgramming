class Person
{
    public name:string;     //public property - accessible anywhere
    protected age:number;   //protected property - accessed the property within the class and it's child class
    private ssn:number;             //private property - only within the class

    constructor(name:string,age:number, ssn:number)
    {
        this.name=name;
        this.age=age;
        this.ssn=ssn;
    }

    displayInfo()
    {
        console.log("Name: ",this.name);
        console.log("Age: ",this.age);
        console.log("SSN: ",this.ssn);

    }
}

class Employee extends Person
{
    private employeeId:number;

    constructor(name:string,age:number, ssn:number, id:number)
    {
        super(name,age,ssn);
        this.employeeId=id;
    }

    showEmployeeDetails()
    {
        console.log(this.name);   //public - accessible
        console.log(this.age);    //protected - accessible 
        //console.log(this.ssn);    //Error: private property
        console.log(this.employeeId);  //Accessible - because we declared inside the class
    }

}

let emp=new Employee("Sasi", 26, 102345, 101);
emp.displayInfo();
emp.showEmployeeDetails();

console.log(emp.name); //Accessible
//console.log(emp.age);  //Not accessible
//console.log(emp.ssn);  //Not accessible