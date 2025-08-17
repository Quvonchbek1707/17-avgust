
function removeSpaces(str){
    return str.replace(/\s+/g, ' ').trim();
}
console.log(removeSpaces("Hello World! How are you?")); // "HelloWorld!Howareyou?"
