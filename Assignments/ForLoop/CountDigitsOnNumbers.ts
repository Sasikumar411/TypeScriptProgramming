let num:number=2234;
let sum:number=0;

for(; num!=0; num=Math.floor(num/10)){
    sum=sum+ num%10;
}
console.log(sum);

