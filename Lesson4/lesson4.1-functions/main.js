// function writer(productTitle, price, description) {
//     document.write(
//         `  <div>
//             <h2>${productTitle} - ${price}</h2>
//             <p>${description}</p>
//         </div>`
//     );
// }
//
// writer('Milk', 50, 'This is some milk');
// writer('Coffee', 250, 'This is some coffee');
//
//
// let books = [
//     {title: 'Book A', pages: 400},
//     {title: 'Book B', pages: 300},
//     {title: 'Book C', pages: 200},
//     {title: 'Book D', pages: 100}
// ];
//
// function printArray(array) {
// for (item of array) {
//     console.log(item);
// }
// }
//
// printArray(books);

// Return

// function calc(a, b) {
//     let result = a + b;
//     return result;
// }
//
// let r1 = calc(2, 3);
// let r2 = calc(4, 5);
// console.log(r1, r2);

// з певної суми вивести ПДВ і військовий збір

// function percentage(cash, percent) {
//     return cash / 100 * percent;
// }
//
// function tax(sum) {
//     return sum - percentage(sum, 20) - percentage(sum, 1.5);
// }
//
// tax(50000);
// let result = tax(50000);
// console.log(result);

let users = [
    {name: 'vasya', age: 31, status: false},
    {name: 'petya', age: 30, status: true},
    {name: 'kolya', age: 29, status: true},
    {name: 'olya', age: 28, status: false},
    {name: 'max', age: 30, status: true},
    {name: 'anya', age: 31, status: false},
    {name: 'oleg', age: 28, status: false},
    {name: 'andrey', age: 29, status: true},
    {name: 'masha', age: 30, status: true},
    {name: 'olya', age: 31, status: false},
    {name: 'max', age: 31, status: true}
];

function userFilter(users) {
    let filteredUsers = [];
    for (let user of users) {
        if (user.age > 30) {
            filteredUsers.push(user);
        }
    }
    return filteredUsers;
}

let filter = userFilter(users);
console.log(filter);