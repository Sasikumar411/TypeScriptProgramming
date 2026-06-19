//  String - Test value or a combination of characters
/*

1. Single Quote - String literal ('SingleQuote')
2. Double Quote - String literal ("DoubleQuote")
3. backtick(``) - String template - When we try use a string variable inside another string value ${variable}`

// index in string starts with 0

'' or "" or ``(backtick)
*/

// Declaration of strings

let str1:string='This is a string with single quote';
let str2:string="This is a string with double quote";
let str3:string=`This is a string with back tick`;

console.log(str1);
console.log(str2);
console.log(str3);

// When to use backtick  ``

let num:number=10;

console.log("Number is: ",num); //not valid
console.log('Number is: ',num); //not valid
console.log(`Number is: ${num}`) //valid

// String methods

let str:string="Hello TypeScript!";

//1. Length - find the length of a string(how many number of characters)
console.log("Length of a string: ",str.length);

//2. toUpperCase() and toLowerCase()
console.log("Upper case: ",str.toUpperCase());
console.log("Lower case: ",str.toLowerCase());

//3. charAt(index) and indexOf(string)
console.log("Character at 4th index: ",str.charAt(4));
console.log("index of Type: ,",str.indexOf('Type'));

//4. SubString(starting index, ending index)
// Hello, TypeScript!
console.log("Sub string of a string: ",str.substring(0,5));

//5. includes(): returns true or false (boolean)
console.log(str.includes("abc"));  //false
console.log(str.includes("TypeScript"));  //true
console.log(str.includes("!")); //true

//6. startsWith() and endsWith(): returns true or false (boolean)
console.log(str.startsWith("Hel"));  //true
console.log(str.endsWith("ipt!"));  //true
console.log(str.endsWith("f"));  //false

//7. replace()
//"Hello, TypeScript!"
console.log(str.replace("TypeScript", "World"));

//8. split() - break the strings into multiple parts based on the delimeter and returns an arrar
//Ex1: 
let words:string[]=str.split(" ");
console.log("After spliting the string: ",words);

//Ex2: 
let myString:string="abc@gmail.com,xyzabc";
let arr:string[]=myString.split(",");
console.log("Email: ",arr[0]);
console.log("PassWord: ",arr[1]);

//9.trim(), trimStart(), trimEnd()
myString="    Welcome to typeScript    ";
console.log("Original string: ",myString);
console.log("Trim string: ",myString.trim());
console.log("TrimStart string: ",myString.trimStart());
console.log("TrimSEnd string: ",myString.trimEnd());

//10. Concat()
str1="Welcome ";
str2="to TypeScript ";
str3="and JavaScript!"

console.log("After concatenation: ",str1.concat(str2));
console.log("After concatenation: ",str1+str2);
console.log(str1.concat(str2).concat(str3));

// Concept of string immutability

let num1:number=10;

let res=num1+5;
console.log(res);  //15
console.log(num1); //10

str1="welcome ";
let modifiedString=str1.concat("to TypeScript.");
console.log(str1);
console.log(modifiedString);

//Multiline string

let multiLine:string=`Welcome 
                        to TypeScript`;
console.log(multiLine);
