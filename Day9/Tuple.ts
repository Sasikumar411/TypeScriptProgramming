/*
* Tuples in Typescript
* A Tuple is a fixed-length array where each element has a specific type.
* It helps in storing multiple fields of different data types together.
*/


// Example 1: Tuple with 2 values
/*
let person:[string, number]=["Sasi", 12];
console.log(person[0])
console.log(person)
console.log(person[1])
*/

// Example 2: Tuple with multiple values

let user:[number, string, boolean, number, string]=[12, "Sasi", true, 23, "Scott"];
for(let i=0; i<user.length; i++){
    console.log(user[i])
}

console.log("--------------");

// Example 3: Iterate Tuple in 'for.......in' loop

for(let i in user){
    console.log(user[i]);
}

console.log("---------------");

// Example 4: Iterate Tuple in 'for......of' loop

for(let value of user){
    console.log(value)
}

// Example 5: Tuple Array (Array of Tuples)

console.log("------------");

let students:[number, string][]=[[101,"Sasi"], [102, "Scott"], [103,"Steve"], [104, "Alex"]];

console.log(students.length);

let tp=students[0];   //[101, "Sasi"]
console.log(tp[0]);  //101

console.log(students);

