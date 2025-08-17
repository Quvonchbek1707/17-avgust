// element type qaytaruvchi array

function arrayValuesTypes(arr) {
    let parsed = JSON.parse(arr);
    let result = [];
    for (let i = 0; i < parsed.length; i++) {
        result.push(typeof parsed[i]);
    }
    return result;
}
