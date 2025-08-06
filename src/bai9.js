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
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    return Math.pow(base, 1 / root);
}
function factorial(n) {
    if (n < 0)
        return "Không thể tính giai thừa âm!";
    if (!Number.isInteger(n))
        return "Chỉ nhận số nguyên!";
    let result = 1;
    for (let i = 2; i <= n; i++)
        result *= i;
    return result;
}
function handleOperation(input) {
    const input1 = document.getElementById("input1").value;
    const input2 = document.getElementById("input2").value;
    const resultEl = document.getElementById("result");
    const num1 = checkValue(input1);
    const num2 = checkValue(input2);
    if (input !== "!" && (num1 === null || num2 === null)) {
        resultEl.innerText = "Lỗi: Vui lòng nhập số hợp lệ!";
        return;
    }
    if (input === "!" && num1 === null) {
        resultEl.innerText = "Lỗi: Giai thừa cần một số hợp lệ ở ô đầu tiên!";
        return;
    }
    let result;
    switch (input) {
        case '+':
            result = add(num1, num2);
            break;
        case '-':
            result = sub(num1, num2);
            break;
        case '*':
            result = mul(num1, num2);
            break;
        case '/':
            result = div(num1, num2);
            break;
        case '^':
            result = power(num1, num2);
            break;
        case '√':
            result = sqrt(num1, num2);
            break;
        case '!':
            result = factorial(num1);
            break;
        default:
            result = "Phép toán không hợp lệ!";
    }
    resultEl.innerText = `Kết quả: ${result}`;
}
// export {};
//# sourceMappingURL=bai9.js.map