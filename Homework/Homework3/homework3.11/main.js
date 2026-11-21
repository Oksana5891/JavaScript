// є масив [2,17,13,6,22,31,45,66,100,-18] :

let numbers = [2,17,13,6,22,31,45,66,100,-18];

// 1. перебрати його циклом while

// let i = 0;
// while (i < numbers.length) {
//     let number = numbers[i];
//     console.log(number);
//     i++
// }

// 2. перебрати його циклом for

// for (let i = 0; i < numbers.length; i++) {
//     const number = numbers[i];
//     console.log(number);
// }

// 3. перебрати циклом while та вивести  числа тільки з непарним індексом

// let i = 0;
// while (i < numbers.length) {
//     let number = numbers[i];
//     if (i % 2 !== 0) {
//         console.log(number);
//     }
//     i++
// }

// 4. перебрати циклом for та вивести  числа тільки з непарним індексом

// for (let i = 0; i < numbers.length; i++) {
//     const number = numbers[i];
//     if (i % 2 !== 0) {
//         console.log(number);
//     }
// }

// 5. перебрати циклом while та вивести  числа тільки парні  значення

// let i = 0;
// while (i < numbers.length) {
//     let number = numbers[i];
//     if (number % 2 === 0) {
//         console.log(number);
//     }
//     i++
// }

// 6. перебрати циклом for та вивести  числа тільки парні  значення

// for (let i = 0; i < numbers.length; i++) {
//     const number = numbers[i];
//     if (number % 2 === 0) {
//         console.log(number);
//     }
// }

// 7. замінити кожне число, кратне 3, на слово “okten”

// for (let i = 0; i < numbers.length; i++) {
//     const number = numbers[i];
//     if (number % 3 === 0) {
//         numbers[i] = 'okten';
//     }
// }
// console.log(numbers);

// 8. вивести масив у зворотньому порядку.

// for (let i = numbers.length - 1; i >=0; i--) {
//     const number = numbers[i];
//     console.log(number);
// }

// 9. всі попередні завдання (окрім 8), але у зворотньому циклі (задом наперед)

// 1.1

// let i = numbers.length - 1;
// while (i >=0) {
//     let number = numbers[i];
//     console.log(number);
//     i--
// }

// 2.1

// for (let i = numbers.length - 1; i >=0; i--) {
//     const number = numbers[i];
//     console.log(number);
// }

// 3.1

// let i = numbers.length - 1;
// while (i >=0) {
//     let number = numbers[i];
//     if (i % 2 !== 0) {
//         console.log(number);
//     }
//     i--
// }

// 4.1

// for (let i = numbers.length - 1; i >=0; i--) {
//     const number = numbers[i];
//     if (i % 2 !== 0) {
//         console.log(number);
//     }
// }

// 5.1

// let i = numbers.length -1;
// while (i >=0) {
//     let number = numbers[i];
//     if (number % 2 === 0) {
//         console.log(number);
//     }
//     i--
// }

// 6.1

// for (let i = numbers.length - 1; i >=0; i--) {
//     const number = numbers[i];
//     if (number % 2 === 0) {
//         console.log(number);
//     }
// }

// 7.1

for (let i = numbers.length - 1; i >=0; i--) {
    const number = numbers[i];
    if (number % 3 === 0) {
        numbers[i] = 'okten';
    }
}
console.log(numbers);




