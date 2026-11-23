// Створити порожній масив. Наповнити його 10 елементами (різними за типами) через звернення до конкретних індексів. Вивести в консоль всі його елементи в циклі.

let arr = [];

arr[0] = 'hello';
arr[1] = 'world';
arr[2] = 'test';
arr[3] = 'car';
arr[4] = 10;
arr[5] = 2.5;
arr[6] = 100;
arr[7] = 9999999;
arr[8] = true;
arr[9] = false;

for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    console.log(item);
}

// Створити цикл for на 10  ітерацій з кроком 1. Вивести поточний номер кроку через console.log та document.write

for (let i = 1; i <= 10; i++) {
    console.log(i);
    document.write(`${i} <br>`);

}

// Створити цикл for на 100 ітерацій з кроком 1. Вивести поточний номер кроку через console.log та document.write

for (let i = 1; i <= 100; i++) {
    console.log(i);
    document.write(`${i} <br>`);
}

// Створити цикл for на 100 ітерацій з кроком 2. Вивести поточний номер кроку через console.log та document.write

for (let i = 1; i <= 200; i += 2) {
    console.log(i);
    document.write(`${i} <br>`);
}

// Створити цикл for на 100 ітерацій. Вивести тільки парні кроки. через console.log + document.write

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
        document.write(`${i} <br>`);
    }
}

// Створити цикл for на 100 ітерацій. Вивести тільки непарні кроки. через console.log + document.write

for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        console.log(i);
        document.write(`${i} <br>`);
    }
}
