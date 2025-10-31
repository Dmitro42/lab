/* =====================================================
   Завдання 1: Робота з об'єктами [cite: 359]
=====================================================
*/
console.log("--- Завдання 1 ---");

// 1. Створення об'єкта book [cite: 360, 366-370]
let book = {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    year: 1997,
    isRead: true,
    
    // 2. Додавання методу bookInfo [cite: 371, 379-382]
    bookInfo() {
        // Використовуємо шаблонні рядки для форматування
        console.log(`Назва: ${this.title}, Автор: ${this.author}, Рік видання: ${this.year}, Прочитана: ${this.isRead ? "Так" : "Ні"}`);
    }
};

// Виклик методу [cite: 383]
book.bookInfo();

// 3. Зміна властивості isRead [cite: 385]
book.isRead = !book.isRead;
console.log("...Змінили статус 'isRead'...");
book.bookInfo(); // Повторний виклик [cite: 385]

/* =====================================================
   Завдання 2: Робота з масивами та об'єктами [cite: 386]
=====================================================
*/
console.log("\n--- Завдання 2 ---");

// 1. Створення масиву library [cite: 387, 389-392]
let library = [
    { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", year: 1997, isRead: true },
    { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, isRead: false },
    { title: "1984", author: "George Orwell", year: 1949, isRead: true }
];

// 2. Функція displayLibrary [cite: 393-399]
function displayLibrary() {
    console.log("--- Список книг у бібліотеці ---");
    // Використовуємо forEach для перебору масиву
    library.forEach(book => {
        // Виводимо інформацію про кожну книгу
        console.log(`Назва: ${book.title}, Автор: ${book.author}, Рік видання: ${book.year}, Прочитана: ${book.isRead ? "Так" : "Ні"}`);
    });
}

// 3. Додавання нової книги [cite: 400]
console.log("\n...Додаємо нову книгу...");
library.push({ title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, isRead: false }); [cite: 401]
displayLibrary(); // Виклик функції для оновленого списку [cite: 401]

/* =====================================================
   Завдання 3: Робота з методами масивів [cite: 402]
=====================================================
*/
console.log("\n--- Завдання 3 ---");

// 1. Сортування масиву за роком [cite: 403]
// (a, b) => a.year - b.year сортує від найстарішого до найновішого
library.sort((a, b) => a.year - b.year); [cite: 407-408]
console.log("Відсортовані книги за роком видання:", library); [cite: 409]

// 2. Фільтрація непрочитаних книг [cite: 404]
// book => !book.isRead означає "повернути книги, де isRead є false"
let unreadBooks = library.filter(book => !book.isRead); [cite: 410] // Увага: в PDF помилка (book.isRead), тут виправлено на !book.isRead
console.log("Непрочитані книги:", unreadBooks); [cite: 411]

// 3. Пошук книги за автором [cite: 406]
let tolkienBook = library.find(book => book.author === "J.R.R. Tolkien"); [cite: 412]
console.log("Книга Толкіна:", tolkienBook); [cite: 413]

/* =====================================================
   Завдання 4: Взаємодія з користувачем [cite: 414]
=====================================================
*/
console.log("\n--- Завдання 4 ---");

// 1. Функція для додавання книги через prompt [cite: 415, 417-423]
function addBookToLibrary() {
    console.log("\n...Запущено додавання книги користувачем...");
    
    // Запитуємо дані у користувача 
    let title = prompt("Введіть назву книги:");
    let author = prompt("Введіть автора книги:");
    let year = +prompt("Введіть рік видання книги:"); // '+' перетворює рядок на число
    let isRead = confirm("Чи прочитана книга? (ОК = Так, Відміна = Ні)");

    // Додаємо нову книгу в масив [cite: 423]
    library.push({ title, author, year, isRead });
    
    // 2. Виводимо оновлений список [cite: 416, 423]
    displayLibrary();
}

// Виклик функції, щоб запустити процес
addBookToLibrary(); [cite: 424]