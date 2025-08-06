function checkChar(word) {
    for (let i = 0; i < word.length; i++) {
        const char = word.charAt(i);
        if (word.indexOf(char) !== word.lastIndexOf(char)) {
            return false;
        }
    }
    return true;
}
function findLongWord(str) {
    const words = str.split(" ");
    let longWord = "";
    for (const word of words) {
        if (checkChar(word) && word.length > longWord.length) {
            longWord = word;
        }
    }
    return longWord;
}
const input = "hello world apple banana orange pumpkin cucumber";
const result = findLongWord(input);
console.log(result);
export {};
//# sourceMappingURL=bai10.js.map