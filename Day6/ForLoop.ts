// For Loop: A for loop is typically used when the number of iterations is known beforehand.

/*

for(initialization; condition; inc/dec)
{
  //statements
}
*/

//Example 1: Print 1-10 numbers
/*
for(let i:number=1; i<=10; i++)
{
    console.log(i)
}
*/

// Example 2: print even numbers between 1-10
//Method 1:
/*
for(let i:number=2; i<=10; i+=2)
{
    console.log(i);  
}
*/

//Method 2:
/*
for(let i:number=1; i<=10; i++)
{
    if(i%2==0)
    {
        console.log("Even: "+i)
    }
    else{
        console.log("Odd: "+i)
    }
}


// Example 3: 10 - 1
for(let i:number=10; i>=1; i--)
{
    console.log(i);
}

*/

// Example 4:
/*
for(let i=1; i<=5; i++)
{
    console.log(i)
}
    console.log(i)
*/

let i:number;

for(i=1; i<=5; i++);

console.log(i); //6