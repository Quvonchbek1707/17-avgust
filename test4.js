// arrayning oxirgi elementini qaytaradigan funksiya

function getLastItem(str){
    let parsed = JSON.parse(str);
    if (parsed.length === 0) {
        return null; // Agar array bo'sh bo'lsa, null qaytarish
    }
    return parsed[parsed.length - 1];
}
