// juft o'rindagi qiymatlarni qaytaradigan funksiya

function getOddValue(arr) {
    let parsed = JSON.parse(arr);
    let result = [];
    for (let i = 1; i < parsed.length; i += 2) {
        result.push(parsed[i]);
    }
    return result;
}
