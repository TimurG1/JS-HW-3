const result = 5 + 5 + '5';
console.log(typeof result);
const email = 'tymur.@gmail.com';
const includeEmail = email.includes("@");
console.log(includeEmail);
const lengthEmail = email.length;
console.log(lengthEmail);

const a = "My ";
const b = "name ";
const c = "is ";
const fullName = a + b + c + 'Victor';
console.log(fullName);

const userName = prompt('Введіть своє Ім`\я');
const payment = 300;
const messege = `Дякуємо, ${userName}! До сплати ${payment} гривень`;
alert(messege)