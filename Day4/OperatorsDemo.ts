let a:number=10, b:number=10;

// 1) Arithmetic operators
console.log("************ Arithmetic Operators *************")
console.log(a+b);  
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(5**2);


// 2) Assignment operators
a=10;
b=5;
console.log("************ Assignment Operators *************")

console.log(a+=b);  //a+=b
console.log(a-=b);
console.log(a*=b);
console.log(a/=b);
console.log(a%=b);

// 3) Relational operators
//Returns boolean - true/false
// >  <  >=  <=  ==  !=  ===
console.log("************ Relational Operators *************")

a=10;
b=20;

console.log(a>b);   //false
console.log(a<b);   //true
console.log(a<=b);  //true
console.log(a>=b);  //false 
console.log(a==b);  //false
console.log(a!=b);   //true

//Difference between ==(equality)         ===(strict equality)

console.log("********** Difference between ==   ==== **********)")
let num1:any=10;   //Number
let num2:any="10"; //String

console.log(num1==num2);   //true  (Only compares values)
console.log(num1===num2);  //false (Compares the values & types)

// Logical operators &&   ||   !
// returns true/false
// works between boolean variables

// b1       b2      &&      ||         !
//---------------------------------------
// true   true     true    true      false
// true   false    false   true      
// false  true     false   true      true
// false  false    false   false     

console.log("********** Logical operators **********")
let b1:boolean=true;
let b2:boolean=false;

console.log(b1 && b2);   //false
console.log(b1 || b2);   //true
console.log(!b1);   //false
console.log(!b2);   //true   

// Combination of logical & relational operators

console.log("********** Mixing of logical & relational operators **********")

console.log(20>10 && 10>5);  // true
console.log(10<20 || 5>10);  // true


