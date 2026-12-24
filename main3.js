// let num = Math.floor(Math.random() * 5);

// const Versuch = 3;
// let user_num;

// for(let i = 0; i < Versuch; i++) {
//     user_num = Number(prompt("введите число: "));
    
//     if(num === user_num){
//         alert("угадал");
//         break;
//     }
//     else if (num !== user_num) {
//         alert("не угадал");
//     }
// }

//     if (num !== user_num) {
//         alert("проиграл");
//     }



// let num = 5;
// let user_num = Number(prompt("Введите число: "));

// if (user_num == num) {
//     alert("угадал");
// }   else {
//     alert("не угадал");

//     user_num = Number(prompt("Введите число: "));
//     if (user_num === num) {
//         alert("угадал");
//     }   else {
//         alert("не угадал");

//         user_num = Number(prompt("Введите число: "));
//         if (user_num === num) {
//             alert("угадал");
//         }   else {
//             alert("не угадал");
//         }
//     }
// }


//          FOR

//  for (начало; условие: изменение) {
//      код который повторится
//  }

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// for (let i = 2; i <= 20; i+=2) {
//     console.log(i);
// }

// for (let i = 1; i <= 50; ++i) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }



//          WHILE

// let i = 1; 

// while (i <= 5) {
//     console.log(i);
//     i++;
// }


// i = 0;

// while (true) {
//     console.log(i);
//     if (i === 10) {
//         break;
//     }
// i++;
// }


// let i = 0;

// while (true) {
//     i++;
//     if (i === 10) {
//         continue;
//     }
//     if (i === 20) {
//         break;
//     }
//     console.log(i);
// }


//разные примеры

// for (let i = 1; i <= 10; i++) {
//     alert("Вопрос номер " + i);    
// }

// for (let i = 1; i <= 10; i++) {
//     if (i === 5) {
//         break;
//     }
//     console.log(i);
// }

// for (let i = 1; i <= 10; i++) {
//     if (i === 5) {
//         continue;
//     }
//     console.log(i);
// }

// let number = Number(prompt("введите число"));

// for (let i = 1; i <= 10; i++) {
//     console.log(`${number} x ${number * i}`);
// }


// // задание 1
// let age = Number(prompt("Введитн свой возраст: "));
// if (age >= 18) {
//     console.log("Вы достигли совершенно летия");
// }   else if (age <= 16) {
//     console.log("Вы подросток");
// }   if(age <= 10) {
//     console.log("Вы ребенок");
// }

// // задание 2
// let num = Number(prompt("Введите число: "));
// if(num % 2 === 0){
//     console.log("Число чётное");
// }   else  {
//     console.log("Число не чётное");
// }

// // задание 3
// let bal = Number(prompt("Введите ваши бала за экзамен"));
// if (bal <= 50) {
//     console.log("2");
// }   else if (bal <= 70) {
//     console.log("3");
// }   else if (bal <= 90) {
//     console.log("4");
// }   else if (bal <= 100) {
//     console.log("5");
// }

// // задание 4
// const age = 16;
// const tiket = true;

// let user_age = Number(prompt("Введите свой возраст: "));

// if (user_age >= age && tiket === true) {
//     console.log("Вход разрешён");
// } else {
//     console.log("Иди гуляй");
// }



// // задание 4(другой вариант)

// let age = 16;
// let tiket = 1; 
// let otvet1 = 111;

// let user_age = Number (prompt("Введите возраст: "));
// let bilet = Number (prompt("Есть ли у вас билет: "));
// if (user_age >= age && bilet === tiket) {
//     alert("Вход разрешон"); 
// }  else if (user_age >= age && bilet !== tiket) {
//         alert("купи билет");
//     let buy = Number(prompt("ты хочешь купить билет: "));
//         if (buy === otvet1) {
//             alert("ты купил билет можешь идти в зал");
//     }   else {
//             alert("тогда иди гуляй");
//         }  
// }
// else if (user_age < age) {
//     alert("ты мелкий");
// }



//                               Функции JS


// function sayHello() {
//     console.log("Привет!");
// }

// sayHello;


// function sayHello(name, age) {
//     console.log(`Привет, ${name}. Ваш возраст ${age}.`);
//     console.log("Привет, " + name + " Ваш возраст - " + age);
// }

// sayHello("Viktor", 27);

// function sum(a,b) {
//     return a + b;
// }

// const result = sum(10, 20);
// console.log(result);
// console.log(sum(10,20));

// function multuply(a,b) {
//     return a * b;
// }

// const result = multuply(5, 5);
// console.log(result);

// function test () {
//     console.log("1");
//     return 10;
//      console.log("2");
// }
// test();

// function checkAge(age) {
//     if (age >= 18) {
//         return "Доступ разрещён";
//     }   else {
//         return "Доступ запрещён";
//     }
//     console.log("это текст мы никогда не увидим");
// }

// console.log(checkAge(17));
// console.log(checkAge(18));



//              локальные переменные

// function calculate() {
//     const number = 10;
//     console.log(number);
// }
// calculate();

// function calculate() {
//     const number = 10;
//     console.log(number);         <-- плохой пример( переменная внутри функции)вызывается вне функции
// }
// calculate(number);

// function getRandomNumver() {
//     return Math.floor(Math.random() * 10);
// }
// const number = getRandomNumver();

// let rand = Math.random();

// console.log(rand);
// console.log(Math.floor(rand * 10));
// console.log(Math.floor(rand));


// const num1 = Number(prompt("Введите первое число"));
// const num2 = Number(prompt("Введите второе число"));
// let znak = prompt("Введите znak");

// let otvet;

// function calkulate(num1, num2, znak) {

//     otvet = eval (`${num1} ${znak} ${num2}`);

//     return;
// }

// alkulate(num1, num2, znak);


// const car = {
//     name: "BMW",
//     price: "50 000$",
//     color: ["черный","белый","серый","красный"],
//     engine: "5",
//     city: {
//         sochi: true,
//         krasnodar: false
//     }
// }

// console.log(car.name);
// console.log(car.prise);
// console.log(car["color"]);

// const property = "price";
// console.log(car[property]);

// car.price = 25000;
// console.log(car.price);

// car.year = 2015;
// console.log(car.year);
// delete car.engine;

// console.log(car.color[0]);
// console.log(car.city.sochi);


//          методы обьекта

// const user = {
//     name: "Viktor",
//     age: "27",
//     // sayHello: function () {
//     //     console.log("привет, мое имя " + this.name)
//     // }
//     sayHello() {
//         console.log(`привет, мое имя  + ${this.name}`)
//     }
// } 
// user.sayHello();


// // перебо свойств обьекта

// for (const key in user) {
//     console.log(key, user[key]);
// }


//                      №1
// const person = {
//     name: "никита",
//     age: 18,
//     hight: 168,
//     like_color: "green",
//     city: {
//         sochi: true,
//         krasnodar: false
//     },
//     say: function () {
//         console.log(`"привет, мое имя " + ${this.name}`)
//     },
// }
// person.say();

// console.log(person.name);
// console.log(person ["age"]);
// console.log(person ["like_color"]);
// console.log(person.city.sochi);

//                          №2
// const product = {
//     name: "car",
//     price: 20000,

//     print_info() {
//         console.log(`название карточки + ${this.name}`);
//         console.log(`название карточки + ${this.price}`);
//     },

//     N_P (new_price) {
//         this.price = new_price;
//          console.log(`название карточки + ${this.price}`);
//     }
// };  

// product.print_info();
// product.N_P(5);



// //                  задача №1

// const objekt = {
//     name: "никита",
//     familien: "лущин",
//     age: 18,
//     hight: 167,
//     proff: "программист",

//     n_p(new_proff) {
//         this.proff = new_proff;
//         console.log(`новая проффесия + ${this.proff}`);
//     }
// }

// console.log(objekt.name);
// console.log(objekt.familien);
// console.log(objekt.age);
// console.log(objekt.hight);
// console.log(objekt.proff);
// objekt.n_p("pilot");

// objekt.contry = "rus";
// console.log(objekt.contry);

// //                  задача №2

// const tovar = { 
//   name: "свеча", 
//   price: 1000, 
//   col: 10,  
//     getTotal() {  
//     return this.price * this.col; 
//   } 
// };

// console.log(tovar.name); 
// console.log(tovar.col);  
// console.log(tovar.getTotal()); 

// //                  задача №3

// const car = {
//     marka: "lada",
//     model: "f5",
//     year: 2001,

//     showInfo() {
//         console.log(this.marka + " " + this.model + " " + this.year);
//     }
// }
// car.showInfo();

// //                  задача №4

// const object = {
//     name: "viktor",
//     age: "27",
//     hight: "180",
//     prof: "program",
// }

// for (const key in object) {
//     console.log(key,object[key]);
// }



