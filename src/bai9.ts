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

function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

function sqrt(base: number, root: number): number {
  return Math.pow(base, 1 / root);
}

function factorial(n: number): number | string {
  if (n < 0) return "Không thể tính giai thừa âm!";
  if (!Number.isInteger(n)) return "Chỉ nhận số nguyên!";
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function handleOperation(input: string): void {
    const input1 = (document.getElementById("input1") as HTMLInputElement).value;
    const input2 = (document.getElementById("input2") as HTMLInputElement).value;
    const resultEl = document.getElementById("result") as HTMLElement;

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

    let result: number | string;

    switch (input) {
        case '+':
            result = add(num1!, num2!);
            break;
        case '-':
            result = sub(num1!, num2!);
            break;
        case '*':
            result = mul(num1!, num2!);
            break;
        case '/':
            result = div(num1!, num2!);
            break;
        case '^':
            result = power(num1!, num2!);
            break;
        case '√':
            result = sqrt(num1!, num2!);
            break;
        case '!':
            result = factorial(num1!);
            break;
        default:
            result = "Phép toán không hợp lệ!";
    }
    resultEl.innerText = `Kết quả: ${result}`;
}