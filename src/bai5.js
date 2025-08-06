let fisrtName = "john";
let lastName = "doe";
function check(name) {
    return name[0]?.toUpperCase() + name.slice(1);
}
fisrtName = check(fisrtName);
lastName = check(lastName);
let fullName = `${fisrtName} ${lastName}`;
console.log(fullName);
export {};
//# sourceMappingURL=bai5.js.map