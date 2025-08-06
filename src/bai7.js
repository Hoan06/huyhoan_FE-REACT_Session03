let str = "hello world";
function check(str) {
    let result = "";
    for (let char of str) {
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result;
}
let result = check(str);
console.log(result);
export {};
//# sourceMappingURL=bai7.js.map