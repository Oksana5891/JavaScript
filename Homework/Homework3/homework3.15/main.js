//1. Створити пустий масив та :
//

let numbers = [];

// a. заповнити його 50 парними числами за допомоги циклу.

for (let i = 1; i <= 50; i++) {
    numbers.push(i * 2);
}
console.log(numbers);

// b. заповнити його 50 непарними числами за допомоги циклу.
//
for (let i = 0; i < 100; i++) {
    if (i % 2 !== 0) {
        numbers.push(i);
    }
}

console.log(numbers);

// c. Заповнити масив 20-ма рандомними числами. (Google: Generate random number JS)

for (let i = 0; i < 20; i++) {
    numbers.push(Math.floor(Math.random() * 100));
}

console.log(numbers);

// d. Заповнити масив 20-ма рандомними числами в діапазоні від 8 до 732 (Google: Generate random number JS)

for (let i = 0; i < 20; i++) {
    numbers.push(Math.floor(Math.random() * (732 - 8 + 1)) + 8);
}

console.log(numbers);