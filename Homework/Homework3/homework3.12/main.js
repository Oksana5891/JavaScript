// Створити масив з 10 числових елементів. Вивести в консоль всі його елементи в циклі.

// let numbers = [1,2,3,4,5,6,7,8,9, 10];
//
// for (let i = 0; i < numbers.length; i++) {
//     const number = numbers[i];
//     console.log(number);
// }

// Створити масив з 10 строкових елементів. Вивести в консоль всі його елементи в циклі.

// let randomWords = ['cat', 'dog', 'bear', 'test', 'java script', 'html', 'css', 'SQL', 'java', 'typescript'];
//
// for (let i = 0; i < randomWords.length; i++) {
//     const randomWord = randomWords[i];
//     console.log(randomWord);
//
// }

// Створити масив з 10 елементів будь-якого типу. Вивести в консоль всі його елементи в циклі.

// const myArray = [42, "Hello", true, null, undefined,
//     {name: "Olena", age: 20},
//     [1, 2, 3],
//     function greet() {
//         return "Hello!";
//     },
//     3.14,
//     Symbol("id")
// ];

// let i = 0;
// while (i < myArray.length) {
//     console.log(myArray[i]);
//     i++
// }

// Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки булеві елементи

// let items = [10, 25.5, -7, "JavaScript", "Hello", "array", true, false, 100, "the end"];
//
// for (let item of items) {
//     if (typeof item === "boolean") {
//         console.log(item);
//     }
// }

// Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки числові елементи

// let data = [3, "JavaScript", false, 42.7, "code", true, -15, "web", true, 8];
//
// for (let i = 0; i < data.length; i++) {
//    if (typeof data[i] === "number") {
//        console.log(data[i]);
//    }
//
// }

// Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки рядкові елементи

let values = ["hello", 77, true, -3.5, "world", false, 12, "JS", 0, false];

let i = 0;
while (i < values.length) {
    if (typeof (values[i]) === "string") {
        console.log(values[i]);
    }
    i++
}