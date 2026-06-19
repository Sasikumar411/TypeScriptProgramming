// =========== forEach(), map(), filter(), reduce(), some(), every() ===========

// 1. forEach() - Executes a function once for each array element
// It takes function as a parameter

// Syntax: array.forEach(function(currentValue, index){})

// currentValue - The current element being processed in the array
// index (optional) - The index of the current element being processed in the array
// array(optional) - The array the current element belongs to

// EX1: Get index of all the fruits along with the value
let fruits:string[]=['apple','banana','orange','mango','kiwi'];

console.log("Printing fruits along with index using for loop....");

for(let i in fruits){
    console.log(i,fruits[i]);
}

console.log("Printing fruits along with index using 'for each' method....");
/*
fruits.forEach(function(element, index)
{
    console.log(`${element}, ${index}`);
})
*/
// Arrow fucntion
fruits.forEach((element, index) =>
{
    console.log(`${element}, ${index}`);
})


// EX2: 
console.log("Converting lower case to upper case........");
fruits.forEach((element) =>
{
    console.log(element.toUpperCase());
});


// 2. map() - Creates a new array with the result of calling the fucntion on every element of an array
// It takes fucktion as a parameter
// Returns the same number of elements that we have in original way

// Ex1: Get square of all the numbers in an array. Ex: [1,2,3] then result should be [1,4,9]

let numbers:number[]=[1,2,3,4,5];
console.log("Printing array using Map()");

let squaredNumbers=numbers.map(function(element){
    return (element * element);
})

console.log("Squared numbers: ", squaredNumbers);
console.log("Original array: ", numbers);


// Ex2: Double each number [1,2,3,4,5] ---> [2,4,6,8,10]

let doubledValues=numbers.map((element)=>{  // If you have single return statment inside the arrow fucntion, then {} and resturn statemets are optional
    return (element + element);
})
console.log("Doubled numbers: ",doubledValues)


// 3. filter() - Creates a new array with all the elements that pass/satisfy the function
// It takes function as a parameter
// Returns either same or fewer number of elements compared to original array.

console.log("----------Printing array using filter----------");

// Ex1: Get only even numbers from an array

let evenNumbers=numbers.filter((element)=> (element%2==0))    // If you have single return statment inside the arrow fucntion, then {} and resturn statemets are optional

console.log("Even numbers: ", evenNumbers);

// Ex2: Get the only numbers greater than 3

let filteredNumbers=numbers.filter((element)=>{
    return element>3;
})
console.log("Numbers greater than 3: ", filteredNumbers);


// 4. reduce() - Applies a function on every element of an array and returns a single value
// Syntax: array.reduce(function(accumulator, currentValue, index, array){})

// Ex1: Get the total (sum) of all the elements in an array

//let total=0;

/*for(let i=0; i<numbers.length; i++)
{
    total=total+numbers[i];
}
console.log("Sum of the numbers: ",total);
*/

console.log("---------Using reduce method---------")

let reduceResult=numbers.reduce((total, element )=>{
    return(total+element);
},0) // Here 0 is default value of accumulator. if expect 0 is our accumulator value we should mention separately or here.
console.log("Sum of the total numbers: ",reduceResult);

// 5. some() - Checks if any element satisfies a condition
// Returns true if at least one element passes the condition, else false
// Syntax: array.some(function(currentValue, index, array){})

// Ex1: Checks the array contains negative values?

let checkNegavtive:boolean=numbers.some((element)=>{
    return(element<0);
})
console.log("Does array contains negative values: ",checkNegavtive);

// Ex2: Checks the array contains positive values?

let checkPositive:boolean=numbers.some((element)=>{
    return(element>0);
})
console.log("Does array contains positive values: ",checkPositive);

// 6. every() - Checks if all element satisfies a condition
// Returns true if at least one element passes the condition, else false
// Syntax: array.some(function(currentValue, index, array){})

// Ex1: 
let allEven=numbers.every((element)=>{
    return(element%2==0);    
})
console.log("All numbers are even?:",allEven);

// Ex2: 
let allOdd=numbers.every((element)=>{
    return(element%2!=0);    
})
console.log("All numbers are odd?:",allOdd);

// Ex:3
let allGreaterThanOne=numbers.every((element)=>{
    return(element>=1);
})
console.log("All are greater than one?: ",allGreaterThanOne);