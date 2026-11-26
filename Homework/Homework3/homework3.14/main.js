let books = [
    {
        title: 'Harry Potter and the Philosopher’s Stone',
        pages: 223,
        authors: ['J. K. Rowling'],
        genres: ['Fantasy', 'Adventure']
    },
    {
        title: 'Good Omens',
        pages: 288,
        authors: ['Neil Gaiman', 'Terry Pratchett'],
        genres: ['Fantasy', 'Comedy', 'Horror']
    },
    {
        title: 'The Lord of the Rings',
        pages: 1178,
        authors: ['J. R. R. Tolkien'],
        genres: ['Fantasy', 'Adventure', 'Epic', 'Drama']
    },
    {
        title: 'The Expanse',
        pages: 600,
        authors: ['Daniel Abraham', 'Ty Franck'],
        genres: ['Science Fiction', 'Adventure', 'Drama', 'Thriller']
    },
    {
        title: '1984',
        pages: 328,
        authors: ['George Orwell'],
        genres: ['Dystopia', 'Science Fiction', 'Political Fiction']
    },
    {
        title: 'The Hitchhiker’s Guide to the Galaxy',
        pages: 224,
        authors: ['Douglas Adams'],
        genres: ['Science Fiction', 'Comedy', 'Adventure']
    },
    {
        title: 'The Talisman',
        pages: 646,
        authors: ['Stephen King', 'Peter Straub'],
        genres: ['Fantasy', 'Horror', 'Adventure', 'Thriller']
    },
    {
        title: 'War and Peace',
        pages: 1225,
        authors: ['Leo Tolstoy'],
        genres: ['Historical Fiction', 'Drama', 'Romance']
    },
    {
        title: 'The Chronicles of Narnia',
        pages: 767,
        authors: ['C. S. Lewis'],
        genres: ['Fantasy', 'Adventure', 'Children’s Literature']
    },
    {
        title: 'A Very Long Book Title About Adventures',
        pages: 450,
        authors: ['Anna Smith', 'John Brown'],
        genres: ['Adventure', 'Mystery']
    }
];

// знайти найбільшу книжку.

let biggestBook = books[0];

    for (let i = 0; i < books.length; i++) {
        if (books[i].pages > biggestBook.pages) {
            biggestBook = books[i];
        }
    }

    console.log(biggestBook);

// знайти книжку/ки з найбільшою кількістю жанрів

let maxGenres = books[0];

for (let i = 1; i < books.length; i++) {
    if (books[i].genres.length > maxGenres.genres.length) {
        maxGenres = books[i];
    }
}

let booksWithMaxGenres = maxGenres.genres.length;

for (let i = 0; i < books.length; i++) {
    if (booksWithMaxGenres === books[i].genres.length) {
        console.log(books[i]);
    }
}

// знайти книжку/ки з найдовшою назвою

let bookWithLongestTitle = books[0];

for (let i = 1; i < books.length; i++) {
    if (books[i].title.length > bookWithLongestTitle.title.length) {
        bookWithLongestTitle = books[i];
    }
}

console.log(bookWithLongestTitle);

let maxTitleLength = bookWithLongestTitle.title.length;

for (let i = 0; i < books.length; i++) {
    if (maxTitleLength === books[i].title.length) {
        console.log(books[i]);
    }
}

// знайти книжку/ки, які писали 2 автори

for (let i = 0; i < books.length; i++) {
    if (books[i].authors.length === 2) {
        console.log(books[i]);
    }
}


// знайти книжку/ки, які писав 1 автор

for (let i = 0; i < books.length; i++) {
    if (books[i].authors.length === 1) {
        console.log(books[i]);
    }
}


// Draft

// let books = [
//     {title: '1984', pages: 328}
// ];
//
// let biggestBook = books[0];
//
// for (let i = 0; i < books.length; i++) {   // 0 < 1 true -> превірка for
//     if (books[i].pages > biggestBook.pages) {    // 328 > 328 false -> одна ітерація циклу
//         biggestBook = books[i];                  // 328
//     }
// }
//
// console.log(biggestBook);

// let books = [
//     {title: 'Book A', pages: 300},
//     {title: 'Book B', pages: 500},
//     {title: 'Book C', pages: 200}
// ];
//
// let biggestBook = books[0];
//
// for (let i = 1; i < books.length; i++) {  // 1 < 3 true -> 1 перевірка for; 2 < 3 true -> 2 перевірка for; 3 < 3 false -> 3 перевірка
//     if (books[i].pages > biggestBook.pages) {     // 500 > 300 true -> 1 ітерація циклу; 200 > 500 false -> 2 ітерація циклу
//         biggestBook = books[i];                   // 500 ; не виконується
//     }
// }
//
// console.log(biggestBook);

// let books = [
//     {title: 'Book A', pages: 400},
//     {title: 'Book B', pages: 300},
//     {title: 'Book C', pages: 200},
//     {title: 'Book D', pages: 100}
// ];
//
// let biggestBook = books[0];
//
// for (let i = 1; i < books.length; i++) { // 4 перевірки for
//     if (books[i].pages > biggestBook.pages) {     // 3 ітерації
//         biggestBook = books[i];
//     }
// }
//
// console.log(biggestBook);

// почткове присвоєння = 400
// 300 > 400 false -> 400
// 200 > 400 false -> 400
// 100 > 400 false -> 400






