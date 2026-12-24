// // обькты date и math

// const  now = new Date();
// console.log(now);

// console.log(typeof now);
// console.log(now.getFullYear());
// console.log(now.getMonth());
// console.log(now.getDay());
// console.log(now.getHours());
// console.log(now.getMinutes());
// console.log(now.getSeconds());
// console.log(now.getMilliseconds());

// const birthday = new Date(1998, 9, 24, 14, 20, 10);
// console.log("BIRTHDAY", birthday);

// const date = new Date("2025-11-05");
// console.log(typeof date);
// console.log(date);

// const day = String(birthday.getDate()).padStart(2, "0");
// const month = String(birthday.getMonth() + 1).padStart(2, "0");
// const year = birthday.getFullYear();
// console.log(`${day}, ${month}, ${year}`);

// const now2 = new Date();
// console.log(now2.toLocaleDateString("ru-RU"));
// console.log(now2.toLocaleTimeString("ru-RU"));

// console.log(now.getTime());

// // сравнение дат

// const date1 = new Date("2026-01-01");
// const date2 = new Date("2026-12-31");
// if (date1 < date2) {
//     console.log("Перва дата раньше второй(вторая больше первой)");
// }

// // MATH

// console.log(Math.round(4.6));
// console.log(Math.round(4.5));
// console.log(Math.round(4.4));

// console.log(Math.floor(4.9));
// console.log(Math.ceil(4.1));
// console.log(Math.trunc(4.19191919));

// console.log(Math.min(4, 1, 9, 3, 7, 11));
// console.log(Math.max(4, 1, 9, 3, 7, 11));

// // ...sored оператор - распоковать массив
// const nums = [33, 11, 22, 88, 77, 55, 44, 99]
// console.log(Math.min(...nums));
// console.log(Math.max(...nums));
// //  возведение в степень
// console.log(Math.pow(2, 4));
// console.log((2 ** 5));
// //  корень числа
// console.log(Math.sqrt(25));
// console.log(Math.sqrt(81));
// console.log(Math.sqrt(33));
// //  случайное число
// console.log(Math.random());
// console.log(Math.random() * 10 + 1);
// console.log(Math.trunc(Math.random() * 10 + 1));
// console.log(Math.floor(Math.random() * 100 + 1));
// //  формула нахождения числа в заданном диапозоне
// const min = 10;
// const max = 30;
// console.log(Math.floor(Math.random() * (min - max + 1)) + min);


// ////  Практика
// ////№1
// const now = new Date();
// console.log("Время", now.toLocaleTimeString("ru-RU"));
// console.log("Дата", now.toLocaleTimeString("ru-RU"));

// ////№2
// const birthYear = Number(prompt("Введите год рождения"));
// const currentYear = new Date().getFullYear();
// const age = currentYear - birthYear;
// console.log("Ваш возраст", age);

// ////№3
// const price = Number(prompt("Введите стоимость товара"));
// if (price > 0) {
//     const discount = Math.floor(Math.random() * (30 - 15 + 1)) + 5;
//     const finalPrice = price - price * (discount / 100);
//     console.log("Скидка:", discount + "%");
//     console.log("Итоговая цена:", Math.random(finalPrice), "Руб.");
// }   else {
//     console.log("Некоректная цена (не может быть отрицательным)");
// }

// // ////№1

// function daysNewYear() {
//     const date1 = new Date(); 
    
//     const date2 = new Date(date1.getFullYear() + 1, 0, 1); 
//     // const date2 = new Date(2027, 0, 1); 
//     const daysLeft = (date2 - date1) / (1000 * 60 * 60 * 24);
    
//     return Math.ceil(daysLeft);
// }

// console.log(`До Нового года осталось: ${daysNewYear()} дней`);


// // ////№2
// const randomNumbers = []; 

// for (let i = 0; i < 10; i++) {
    
//     randomNumbers[i] = Math.floor(Math.random() * 100) + 1; 
// }

// const minNumber = Math.min(...randomNumbers);
// const maxNumber = Math.max(...randomNumbers);

// console.log("Минимальное число:", minNumber);
// console.log("Максимальное число:", maxNumber);




// ////№3
// const min = 1;
// const max = 6;
// let num = (Math.floor(Math.random() * (max - min + 1)) + min);
// console.log(num);


// // ////№1
// let login = prompt("Введите ваш логин:");
// let cleanedLogin = login.trim();

// if (cleanedLogin.length >= 4) {
//     console.log("Логин корректный: " + cleanedLogin);
// } else {
//     console.log("Ошибка: логин должен содержать минимум 4 символа (без учета пробелов).");
// }

// // ////№2
// let sentence = prompt("Введите предложение:");
// // Разбираем строку на массив и убираем пустые элементы 
// let words = sentence.split(" ").filter(word => word !== "");

// console.log("Количество слов: " + words.length);

// // ////№3
// let productsInput = prompt("Введите названия товаров через запятую:");
// // Разделяем по запятой и очищаем каждый элемент от пробелов
// let productsArray = productsInput.split(",").map(item => item.trim());

// productsArray.forEach(product => {
//     if (product !== "") { // Проверка на случай лишней запятой в конце
//         console.log(product);
//     }
// });

// // ////№4
// let fileName = prompt("Введите имя файла (например, image.png):").toLowerCase().trim();

// if (fileName.endsWith(".jpg") || fileName.endsWith(".png")) {
//     console.log("Тип файла: фото");
// } else if (fileName.endsWith(".pdf") || fileName.endsWith(".doc")) {
//     console.log("Тип файла: документ");
// } else if (fileName.endsWith(".mp3")) {
//     console.log("Тип файла: аудиофайл");
// } else if (fileName.endsWith(".mp4")) {
//     console.log("Тип файла: видеофайл");
// } else {
//     console.log("Неизвестный тип файла");
// }

// // ////№5
// let text = prompt("Введите текст:");

// if (text.length > 50) {
//     let shortText = text.slice(0, 50) + "...";
//     console.log(shortText);
// } else {
//     console.log(text);
// }
