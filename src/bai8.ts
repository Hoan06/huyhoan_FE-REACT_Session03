let value1: number | string;
let value2: number | string;

function checkValue(value:number | string): number | null {
    const num = typeof(value) === "string" ? Number(value) : value;
    return isNaN(num) ? null : num;
}

function add(a: number | string,b: number | string): number | string {
    const numA = checkValue(a);
    const numB = checkValue(b);

    if (numA == null || numB == null){
        return "Giá trị không hợp lệ!";
    }
    return numA + numB;
}

function sub(a: number | string,b: number | string): number | string {
    const numA = checkValue(a);
    const numB = checkValue(b);

    if (numA == null || numB == null){
        return "Giá trị không hợp lệ!";
    }
    return numA - numB;
}

function mul(a: number | string,b: number | string): number | string {
    const numA = checkValue(a);
    const numB = checkValue(b);

    if (numA == null || numB == null){
        return "Giá trị không hợp lệ!";
    }
    return numA * numB;
}

function div(a: number | string,b: number | string): number | string {
    const numA = checkValue(a);
    const numB = checkValue(b);

    if (numA == null || numB == null){
        return "Giá trị không hợp lệ!";
    }
    return numA / numB;
}

console.log(add(5,3));
console.log(sub(5,3));
console.log(mul(5,3));
console.log(div(5,3));