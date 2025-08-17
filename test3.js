// Increment array funksiya

function incrementItems(arr){
    let parsed = JSON.parse(arr);
    let result = [];
    for (let i = 0; i < parsed.length; i++) {
        result.push(Number(parsed[i]) + 1);
    }
    return result;

}
