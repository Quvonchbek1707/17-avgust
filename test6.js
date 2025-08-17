
// array summasini qaytarish

function sumArray(arr) {

    let parsed = JSON.parse(arr);
    if (!Array.isArray(parsed)) {
        throw new Error("Input must be an array");
    }
    let sum = 0;
    for (let i = 0; i < parsed.length; i++) {
        sum += Number(parsed[i]);
    }
    return sum;
}
