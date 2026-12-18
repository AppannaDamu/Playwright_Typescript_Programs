let numbers:number[] =[10,20,30];
let largestNum:number = numbers[0];
for(let i=1;i<=numbers.length;i++)
{
    if(numbers[i]>largestNum)
    {
        largestNum= numbers[i];

    }

}

console.log("Largest number: "+largestNum)