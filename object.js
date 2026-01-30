






let user = {

}
for (let i = 1; i < 11; i++) {
    let name = prompt('Ismingizni kiriting')
    let age = +prompt('Yoshingizni kiriting')

    let obj = {
        name: name,
        age: age
    }

    console.log(`foydalanuvchi ${i}`);
    console.log(`ismi ${name}`);
    console.log(`yoshi ${age}`);

    user[`obj${i}`] = obj;
}

console.log(user);

