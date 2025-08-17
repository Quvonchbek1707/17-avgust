// harajatlar funksiyasi

function fiftyThirtyTwenty(n) {
    n = Number(n);
    if (isNaN(n)) {
        throw new Error("Input must be a number");
    }
    else{
        let fifty = n * 0.5;
        let thirty = n * 0.3;
        let twenty = n * 0.2;
        return `{ "ilm": ${fifty}, "harajat": ${thirty}, "kelajak": ${twenty} }`;
    }
}
