let value1;
let value2;
function checkValue(value) {
    const num = typeof (value) === "string" ? Number(value) : value;
    return isNaN(num) ? null : num;
}
function add(a, b) {
    const numA = checkValue(a);
    const numB = checkValue(b);
    if (numA == null || numB == null) {
        return "Giá trị không hợp lệ!";
    }
    return numA + numB;
}
function sub(a, b) {
    const numA = checkValue(a);
    const numB = checkValue(b);
    if (numA == null || numB == null) {
        return "Giá trị không hợp lệ!";
    }
    return numA - numB;
}
function mul(a, b) {
    const numA = checkValue(a);
    const numB = checkValue(b);
    if (numA == null || numB == null) {
        return "Giá trị không hợp lệ!";
    }
    return numA * numB;
}
function div(a, b) {
    const numA = checkValue(a);
    const numB = checkValue(b);
    if (numA == null || numB == null) {
        return "Giá trị không hợp lệ!";
    }
    return numA / numB;
}
console.log(add(5, 3));
console.log(sub(5, 3));
console.log(mul(5, 3));
console.log(div(5, 3));
export {};
//# sourceMappingURL=bai8.js.map