/*
1. Class
2. Read only properties
3. Optional property

4. Static variables & methods 
        * static properties / methods are common/shared across all the objects
        * static properties can be accessed through class name directly
        * static properties / methods can be modified using any object
        * We cannot use this for static properties, instead we can use class name
*/

class Student
{
//properties
    readonly studentId:number;  //Read-only property (can only be assigned ince, inside the constructor)
    name:string;   // Regular property
    email?:string; //Optional property
    static schoolName:string="Greenwood High School";  // Static variable shared among all instances / objects

//constructor
constructor(sid:number, sname:string, email?:string)
{
    this.studentId=sid;
    this.name=sname;
    this.email=email;  //if don't pass email then it is undefined
}

//methods
displayInfo(): void 
{
    console.log("Student ID:",this.studentId);
    console.log("Student name:",this.name);

    if(this.email)
    {
        console.log("Email:",this.email);
    }
    else{
        console.log("Email is not provided.")
    }
    console.log("School name: ", Student.schoolName);  //Access static property usinh Student(class name)
}

static changeSchoolName(newName:string):void{
    Student.schoolName=newName;
}

}

let s1=new Student(101, "Sasi");
let s2=new Student(102, "John", "abc@gmail.com");

//Displlay student info
s1.displayInfo();
s2.displayInfo();

//Change the school name using static method
Student.changeSchoolName("Sunrise Acadamy")

//Try to modify studentId of s1 object
//s1.studentId=111; //Cannot modified because it's a read-only property
console.log("Displaying student info after change school name....")
s1.displayInfo();
s2.displayInfo();

