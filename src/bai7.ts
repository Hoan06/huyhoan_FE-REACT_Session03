let str: string = "hello world";

function check(str:string ): string {
    let result = "";
    for (let char of str) {
        if (!result.includes(char)){
            result += char;
        }
    }
    return result;
}

let result = check(str);
console.log(result);
