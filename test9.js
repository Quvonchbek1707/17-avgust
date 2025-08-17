// array va qiymat tekshiruv 

function check(arr, n){
    let parsed = JSON.parse(arr);
    for (let i=0; i<parsed.length; i++){
        if(parsed[i]===n){
            return true
        }
        else{
            return false
        }
    }
}

