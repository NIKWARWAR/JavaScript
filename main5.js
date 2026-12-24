// строки

// let imay = "viktor";
// console.log(imay);
// console.log(typeof(imay));
// console.log(imay.length);
// console.log(imay[imay.length - 1]);

// imay[0] = "z"
// console.log(imay);
// imay = "max";
// console.log(imay);

// //    методы строк
// const text = "JavaScript";
// console.log(text.toLowerCase());
// console.log(text.toUpperCase());



// const pass = "nik123";
// const user_pass = prompt("Введиет пароль").toLowerCase();

// if (pass === user_pass.toLowerCase()) {
//     console.log("иди");
// }   else {
//     console.log("не иди");
// }


// метод trim
// const name = "   viktor   "
// console.log(name);
// console.log(name.trim());
// console.log(name.trimStart());
// console.log(name.trimEnd());

//метод includes(), startWith(), endWith()

// const text2 = "я учу JS";
// console.log(text2.includes("js")); // <-- true         //возрвщает true / false
// console.log(text2.includes("sdfbsfbs")); // <-- false 

// console.log(text2.toLowerCase().includes("js"));
// console.log(text2.includes("JS"));
// console.log(text2.startsWith("Я"));
// console.log(text2.startsWith("я"));
// console.log(text2.endsWith("S"));
// console.log(text2.endsWith("s"));

//  метод slice - для получ части строки

// const text3 = "JavaScript";
// console.log(text3.slice(0, 4));
// console.log(text3.slice(4, 10));
// console.log(text3.slice(-6));
// console.log(text3.slice(-3));


//  методы replac() и replaceAll()

// const text4 = "В колледже сидим-сидим";
// console.log(text4);
// console.log(text4.replace("сидим", "учимся"));
// console.log(text4.replaceAll("сидим", "учимся"));


//  метод split() и join() - разделение строки на массив и сбор строки из элементов массива

// const text5 = "apple banana orange"
// const fruits = text5.split(" ");
// const fruits1 = text5.split("");
// console.log(fruits);
// console.log(fruits1);

// console.log(fruits.join(""));
// console.log(fruits.join(" "));
// console.log(fruits.join("-"));
// console.log(fruits.join("_"));

// // метод - Подсчет слов

// const words = text5.split(" ");
// console.log("количество слов: ", words.length);


////  №1
// const user_name = prompt("Введите имя");

// console.log(`Регистр: ${user_name.toUpperCase()}, Длина: ${user_name.length}, Последний символ: ${user_name[user_name.length - 1]}`);


////  №2
// const email = prompt("Введите email");

// if (email.includes("@") && email.includes(".")) {
//     console.log("верно");
// } else {
//     console.log("не верно");
// }

////  №3

// const url = "https://domain-name.lol";
// console.log(url.split(":")[0]);
// console.log(url.split("//")[1]);

////  №4

// const full_name = prompt("Введите фио").split(" ");
// console.log("вход", full_name.join(" ")); 
// console.log("выход", full_name.join(" "[0])); 
 
// методы lenght(), toUpperCase(), toLowerCase(), trim(), includes()