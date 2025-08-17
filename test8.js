// array qiymatlari limiti

function arrBetween(n, m, arr){
    let parsed = JSON.parse(arr);
    let result = [];
    for (let i = 0; i < parsed.length; i++) {
        let value = Number(parsed[i]);
        if (value >= n && value <= m) {
            result.push(value);
        }
    }
    return result;
}
