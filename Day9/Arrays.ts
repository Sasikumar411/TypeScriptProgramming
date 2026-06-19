/*
// Arrays in TypeScript

- An array is a speacial type of variable that stores multiple values.
- The values can be of the same date type or different data types.
- Arrays are declared using '[]' or the generic 'Array<T>' type.
- Indexing starts from 0.
- Arrays are an ordered collection of elements
*/

// Approach 1: using literal
/*
let names:string[]=[];  //declaration

//Initialization / Assigning values

names[0]="sasi";
names[1]="smith";
names[2]="vijay";
names[3]="peter";
names[4]="scott";
*/

//let names:string[]=["John", "Smith", "Smith", "Sasi", "Peter"];  //Declaraion and Initialization
//console.log(names);

// Approach 2: Using generic way Array<T> type
/*
let empNames:Array<string>=["John", "Smith", "Smith", "Sasi", "Peter"];
let empIDs:Array<number>=[101,201,301,401];
let data:Array<string | number >=["Sasi", 101, "peter", 201];
let mixedData:Array<any>=[true, 10, "Sasi", null]; 
*/
//console.log(empNames[1]);

// Example 1: Iterating over an array using a traditional for loop
/*
console.log("Size of an array: ", empNames.length); //4

console.log("Employee names........")

for(let i=0; i<=empNames.length-1; i++)
{
    console.log(empNames[i]);   //'i' is representing an index
}
*/

// Example 2: Iterating using the 'for....in' loop (indexes)
/*
console.log("Employee IDs.....")

for(let i in empIDs)
{
    console.log(empIDs[i])
}

// Example 3: Iterating using the 'for....of' loop (values)

console.log("Mixed Data.....")

for(let value of data)   
{
    console.log(value);
}

// Example 4: Passing an Array to the function

// Searcg an element in a array using function


/*
function search(ele:number, arr:number[]):boolean
{
    for(let i=0; i<arr.length;i++)
    {
        if(arr[i]===ele)
            {
                 return true;   //Element found
            }
        else{

        }   

    }
    return false;
}

let arr:number[]=[10,20,30,40,50]
console.log("Array in function.....")
console.log(search(40,arr)); //true
console.log(search(400,arr)); //false
*/

// Example 5: A functions takes an Array and returns an array

function convertAlphabets(arr:string[]):string[]
{
    let res:string[]=[];

    for(let i=0; i<arr.length; i++)
    {
        let result=arr[i].toUpperCase();
        res[i]=result;
    }
    return res;
}

let words:string[]=["hello", "world", "typescript", "sasi"];

console.log(convertAlphabets(words));