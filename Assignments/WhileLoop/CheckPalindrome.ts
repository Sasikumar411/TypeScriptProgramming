let num:number=1212121;
let rev:number=0;
let org_num:number=num;

while(num!=0)
{
    rev=rev*10 + num%10;
    num=Math.floor(num/10);
}
console.log("Reverse number is: ", rev);

if(org_num==rev)
{
    console.log("Given number is a prime number")
}
else{
    console.log("Given number is not a prime number")
}