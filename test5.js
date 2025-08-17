// array va son indexni qaytarish

function search(arr, num) {
    let parsed = JSON.parse(arr);
    for (let i = 0; i < parsed.length; i++) {
        if (Number(parsed[i]) === num) {
            return i;
        }
    }
    return -1;
}