//          МАССИВ

// const students = ["давид", "никита", "артем", "ваня"]
// console.log(students); 

// // const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// console.log(students[0]);//первый элемнт массива
// console.log(students.length);//длинна массива
// console.log(students[students.length - 1]);//последний элемент массива


// //изменение элемента массива
// students[1] = "данил";
// console.log(students);

// //методы массива для добавления и удаления элементов

// const fructs = ["apple", "banana", "pineapple"]
// fructs.push("avocado");// добавление в конец
// console.log(fructs);
// fructs.unshift("avocado");// добав в начало
// console.log(fructs);
// fructs.pop("avocado");// удаление первого
// console.log(fructs);
// fructs.shift("avocado");// удаление последнего
// console.log(fructs);

// // перебор массива с помощью цикла for

// for(let i = 0; i < fructs.length; i++) {
//     console.log(fructs[i])
// }

// // for of

// for (let fruit of fructs) {
//     console.log("+" + fructs);
// }

// //поиск элемента в массива - incluides()

// console.log(fructs.includes("apple"));
// console.log(fructs.includes("sijfb"));



// const produkts = String(prompt("введите фрукт - "));

//     if (fructs.includes(produkts)) {
//         console.log("он есть" + " " + fructs.indexOf(produkts));
//     }   else {
//         console.log("его нет");
//     }


// const shoppingList = ["хлеб", "молоко", "сыр", "яблоки"]
// shoppingList.push("шоколад");
// shoppingList.shift();

// const product = String(prompt('название продукта')).toLowerCase();

// if (shoppingList.includes(product)) {
//     console.log(product,  "уже куплено", shoppingList.indexOf(product))
// }   else {
//     shoppingList.push(product);
//     console.log(shoppingList);
// }

// for (let shopp of shoppingList) {
//     console.log(" Купить: ", shopp);
// }

// const warehouse = [ 
//     {name: "samsung", price: 20000, count: 9}, 
//     {name: "msi", price: 90000, count: 4}, 
//     {name: "apple", price: 21000, count: 19}
//     ];

//     function showWarehouseInfo() {
//         for (let tehnika of warehouse) {
//             console.log(tehnika);
//         }
//     }
//     showWarehouseInfo();

//     function calculateTotalCost () {
//         let total = 0;
//         for (let sum of warehouse) {
//             total += sum.price * sum.count;
//         }
//         console.log(total);
//     }
// calculateTotalCost();


// сортировка массива

// const students = ["давид", "никита", "артем", "ваня"]

// students.sort();
// console.log(students);

// const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const number2 = [1, 12, 3, 44, 5, 66, 37, 18, 9, 10]
// // по возростания
// number.sort((a, b) => a - b);
// console.log(number2);
// // по убыванию
// number.sort((a, b) => b - a);
// console.log(number2);


// //  1
// const ocenka = [1,2,3,4,5];
// console.log(ocenka[0]);
// console.log(ocenka[4]);
// console.log(ocenka[ocenka.length-1]);

// //  2

// const shoppingList = ["хлеб", "молоко", "сыр", "яблоки"]
// shoppingList.push("шоколад");
// shoppingList.push("яицо");
// shoppingList.shift();
// shoppingList.pop();

// const product = prompt('название продукта');

// if (shoppingList.includes(product)) {
//     console.log(product,  "уже куплено", shoppingList.indexOf(product))
// }   else {
//     shoppingList.push(product);
//     console.log(shoppingList);
// }

// for (let shopp of shoppingList) {
//     console.log(" Купить: ", shopp);
// }

// //  3
// const numbers = [1,2,3,4,5];
// let sum = 0;

// for (let num of numbers) { 
//     sum += num;
//     console.log(sum); 
// }

