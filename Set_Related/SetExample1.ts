//let str:string = 'programming';
let num:number[]=[1,2,3,2,3];
let newSet = new Set<number>();
for(let newNum of num)
{
    newSet.add(newNum);

}
console.log(newSet);
console.log([...newSet]);
//console.log([...newSet].join(''));

