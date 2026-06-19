let num:number=8;
let i:number=1;
let count:number=0;

while(num<=1)
{
    if(num%i==0){
        count++;
    }
    i++;
}
if(count==2)
{
    console.log("Given number is a prime number");
}
else{
    console.log("Not a prime number");
}