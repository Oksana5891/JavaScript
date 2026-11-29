//1. Створити пустий масив та :
//

let numbers = [];

// a. заповнити його 50 парними числами за допомоги циклу.
//
// for (let i = 1; i <= 50; i++) {
//     numbers.push(i * 2);
// }
// console.log(numbers);

// b. заповнити його 50 непарними числами за допомоги циклу.
//
// for (let i = 0; i < 100; i++) {
//     if (i % 2 !== 0) {
//         numbers.push(i);
//     }
// }
//
// console.log(numbers);

// c. Заповнити масив 20-ма рандомними числами. (Google: Generate random number JS)

// for (let i = 0; i < 20; i++) {
//     numbers.push(Math.floor(Math.random() * 100));
// }
//
// console.log(numbers);

// d. Заповнити масив 20-ма рандомними числами в діапазоні від 8 до 732 (Google: Generate random number JS)

// for (let i = 0; i < 20; i++) {
//     numbers.push(Math.floor(Math.random() * (732 - 8 + 1)) + 8);
// }
//
// console.log(numbers);


// 2. Вивести за допомогою console.log кожен третій елемент


let randomNumbers = [11, 5, 65, 99, 23, 98, 69, 779, 4000, 5678, 365, 10];

// for (let i = 2; i < randomNumbers.length; i += 3) {
//     console.log(randomNumbers[i]);
// }

// 3. Вивести за допомогою console.log кожен третій елемент, тільки якщо цей елемент є парним.

// for (let i = 2; i < randomNumbers.length; i+=3) {
//     if (randomNumbers[i] % 2 === 0) {
//         console.log(randomNumbers[i]);
//     }
// }

//  4. Вивести за допомогою console.log кожен третій елемент, тільки якщо цей елемент є парним, та записати їх в новий масив

let newArray = [];
//
// for (let i = 2; i < randomNumbers.length; i+=3) {
//     if (randomNumbers[i] % 2 === 0) {
//         console.log(randomNumbers[i]);
//         newArray.push(randomNumbers[i]);
//     }
// }
//
// console.log(newArray);

// 5. Вивести кожен елемент масиву, сусід справа якого є парним

// for (let i = 0; i < randomNumbers.length - 1; i++) {
//     if (randomNumbers[i + 1] % 2 === 0) {
//         console.log(randomNumbers[i]);
//     }
// }


// 6. Є масив з числами [100,250,50,168,120,345,188], Які характеризують вартість окремої покупки. Обрахувати середній чек.

// let purchases = [100, 250, 50, 168, 120, 345, 188];
// let sum = 0;
//
// for (let i = 0; i < purchases.length; i++) {
//     sum += purchases[i];
// }
//
// let avg = sum / purchases.length;
// console.log(avg);

// 7. Створити масив з рандомними значеннями, помножити всі його елементи на 5 та перемістити їх в інший масив.

// let multiply = 0;
//
// for (let i = 0; i < randomNumbers.length; i++) {
//     multiply = randomNumbers[i] * 5;
//     newArray.push(multiply);
// }
//
// console.log(newArray);

// 8. Створити масив з будь-якими значеннями (стрінги, числа, і тд…). пройтись по ньому, і, якщо елемент є числом, додати його в інший масив.

let arr = ['hello', 'world', 'test', 'car', 10, 2.5, 100, 9999999, true, false];
let anotherArray = [];

for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === 'number') {
        anotherArray.push(arr[i]);
    }
}

console.log(anotherArray);