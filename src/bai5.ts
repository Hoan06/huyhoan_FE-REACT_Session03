let fisrtName: string = "john";
let lastName: string = "doe";

function check(name:string): string {
    return name[0]?.toUpperCase() + name.slice(1);
}

fisrtName = check(fisrtName);
lastName = check(lastName);

let fullName:string = `${fisrtName} ${lastName}`;
console.log(fullName);
