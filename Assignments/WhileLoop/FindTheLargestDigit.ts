let num:number=27492119;
let largest:number=0;

while(num!=0)
{
    let digit:number=num%10;

    if(digit>largest){
        largest=digit
    }
    num=Math.floor(num/10);
}
console.log("Largest number is: ", largest);