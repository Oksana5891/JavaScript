// Взяти масив з 10 чисел або створити його. Вивести в консоль тільки ті елементи, значення яких є парними.

let numbers = [11, 5, 65, 99, 23, 98, 69, 779, 4000, 5678];

for (let i = 0; i < numbers.length; i++) {
    const number = numbers[i];
    if (number % 2 === 0) {
        console.log(number);
    }
}

// Взяти масив з 10 чисел або створити його. Створити 2-й порожній масив. За допомогою будь-якого циклу скопіювати значення одного масиву в інший.

let copyNumbers = [];
for (let i = 0; i < numbers.length; i++) {
    copyNumbers.push(numbers[i]);
}
console.log(copyNumbers);

// Дано масив: [ ‘a’, ‘b’, ‘c’] . За допомогою циклу for зібрати всі букви в слово.

let arr = [ 'a', 'b', 'c'];
let word = [];

for (let i = 0; i < arr.length; i++) {
    word += arr[i];
}
console.log(word);

// Дано масив: [ ‘a’, ‘b’, ‘c’] . За допомогою циклу while зібрати всі букви в слово.

let i = 0;
while (i < arr.length) {
    word += arr[i];
    i++;
}
console.log(word);

// Дано масив: [ ‘a’, ‘b’, ‘c’] . За допомогою циклу for of зібрати всі букви в слово.

for (let oneWord of arr) {
    word += oneWord;
}
console.log(word);