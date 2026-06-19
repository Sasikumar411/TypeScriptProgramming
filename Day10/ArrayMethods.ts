let numbers:number[]=[1,2,3,4];
let fruits:string[]=["Apple", "Banana", "Orange", "Mango"];

console.log("Numbers array: ", numbers);
console.log("Fruits array: ",fruits);

//length - attribute
console.log("Size of numbers array: " ,numbers.length);
console.log("Size of fruits array: " ,fruits.length);

// 1. Push() - Add signle/multiple elements to the end of an array
// Syntax: array.push(element1, ...., elementN)

numbers.push(5,6,7);
console.log("After push: ",numbers);   //[ 10, 20, 30, 40, 6, 10, 23 ]

// 2. Pop() - Remove the last elements end of an array
// Syntax: array.pop()

let lastFruit=fruits.pop();
console.log("After pop: ", fruits);
console.log("Remove fruits is: ", lastFruit);

// 3. Shift() - Removes the first element from an array
// Syntax: array.shift()

let shift=numbers.shift();
console.log("After shift: ", numbers);
console.log("Removed number is: ", shift);

// 4. UnShift() - Adds single/multiple elements to the beginning of an array
// Syntax: array.unshift(element1,...., elementN)

fruits.unshift("Kiwi", "Papaya");
console.log("After unshift: ", fruits);

// 5. concat() - Combines two or more arrays
// Syntax: array.concat(array1,.....,arrayN)

let concatArray=numbers.concat([8,9], [10]);
console.log("After concatinated array: " ,concatArray);

// 6. Slice() - Extracts a section of an array
// Sorting index starts from zero
// Ending index will be execlusive, Even if 3 is ending index it will consider 2 (3-1=2)
// Syntax: array.slice(start, end)

let sliceFruits=fruits.slice(2,5);
console.log("After sliced: " ,sliceFruits);

// 7. Splice() - Adds/removes elements from an array(from everywhere)
// Syntax: array.splice()(start, deleteCount, item1,....itemN)

console.log("Current elements in fruits array: ", fruits);

// Ex1: Only removing 
let removedElement=fruits.splice(1,2);
console.log("Removed elements: " ,removedElement);
console.log("After spliced:" , fruits);

// Ex2: Not remove but added
fruits.splice(1,0,"Pinapple", "Grape");
console.log("After splice(1,0,Pinapple, Grape): ", fruits);

// Ex3: Remove and add
fruits.splice(1,2,"mango", "cherry");
console.log("After spliced(1,2, mango, cherry)", fruits);

// 8. indexOf() - Finds the index of an element, If element not found then return -1
// Syntax: array.indexOf(searchElement) or array.indexOf(searchElement, Starting Index)

// Ex1:

let bananaIndex=fruits.indexOf("Banana");
console.log("Index of banana: ", bananaIndex);

// Ex2:
let papayaIndex=fruits.indexOf("papaya");
console.log("Index of papaya is: ",papayaIndex);

// Ex3: 
bananaIndex=fruits.indexOf("Banana", 2);
console.log("Index of banana: ", bananaIndex);

// 9. includes() - Checks if an element exists
// Return - true/false
// Syntax: array.includes(searchElement, fromIndex)

let isAppleExist=fruits.includes("Apple");
console.log("Does fruits includes apple: ", isAppleExist);  //false

let isBananaExist=fruits.includes("Banana");
console.log("Does fruits includes banana: ", isBananaExist); //true

// 10. toString() - Converts array to string
// Syntax: array.toString()

console.log(numbers);  
let numbersString=numbers.toString();
console.log("Converted Array to String: ",numbersString)

let myArray:string[]=['w','e','l','c','o','m','e'];
console.log("Original myArray: ",myArray);

let strArray=myArray.toString();
console.log("COnverted string: ",strArray)


