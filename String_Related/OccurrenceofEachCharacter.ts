let str:string  = "tester";
let mapCharCount = new Map<string,number>()
for(let ch of str)
{
    if(mapCharCount.has(ch))
    {
        mapCharCount.set(ch,(mapCharCount.get(ch) ?? 0)+1);

    }
    else
    {
        mapCharCount.set(ch,1);
    }
}
for(let [ch,numCount] of mapCharCount)
{
    if(numCount>1)
    {
        console.log(ch+':'+numCount);
    }
}