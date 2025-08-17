
function evenOddIndexSums(arr) {
    let parsed = JSON.parse(arr);
    let evenIndexSums = 0;
    let oddIndexSums = 0;
    for(let i=0; i<parsed.length; i++){
        if (i%2==0){
            evenIndexSums+=parseInt(parsed[i]);
        }else{
            oddIndexSums+=parseInt(parsed[i]);
        }
    };
    return `eventIndexSum: ${evenIndexSums}, oddIndexSum: ${oddIndexSums}`
}

console.log(evenOddIndexSums([1, 2, 3, 4, 5, 6])); // {evenIndexSum: 9, oddIndexSum: 12}
