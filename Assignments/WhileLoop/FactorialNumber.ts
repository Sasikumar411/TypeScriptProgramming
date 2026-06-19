let num:number=5;
let fact:number=1;
let org_value:number=num;

while(num>=1)
{
    fact=fact*num;
    num--;
}
console.log("Factorial number of ",org_value," is ",fact);
