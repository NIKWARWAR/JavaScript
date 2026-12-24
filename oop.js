// ООП и классы
class Car {
    #vin;
    constructor(brand, madel, year, color, price, speed, vin) {
        this.brand = brand;
        this.madel = madel;
        this.year = year;
        this.color = color;
        this.price = price;
        this.speed = speed;
        this.#vin = vin;
    }
    showInfo() {
        console.log(`марка: ${this.brand}`);
        console.log(`модель: ${this.madel}`);
        console.log(`год: ${this.year}`);
    }
    showSpeed() {
        console.log(`максимальная скорость ${this.brand} ${this.madel} ${this.speed}`);
    }
    showVin() {
        console.log(`Vin ofr this car ${this.#vin}`);
    }
}   

const car1 =  new Car("bmw", "x7", 2022, "gray", "5000$", 250, "vin123");
const car2 =  new Car("lada", "niva", 2023, "brown", "2000000p", 120, "vin123");

console.log(car1);
console.log(car2);

car1.showInfo();
car2.showInfo();

car1.showSpeed();
car2.showSpeed();

car1.speed = 300;
car2.speed = 150;

car1.showSpeed();
car2.showSpeed();

//  инкапсуляция

console.log(car1.vin);
car1.showVin();
console.log(car2.vin);
car2.showVin();
