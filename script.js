// // console.log("Javascript Working!")

// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }
// // let user1 = {
// //     name  : "Kashan",
// //     email : "kashan@gmail.com"
// // }

// // let balance = 9200

// // class Animal {
// //     eat() {
// //         console.log("Khana kha raha hai");
// //     }
// // }

// // class Dog extends Animal {
// //     // let eat()
// // }
// // class Cat extends Animal {}

// // class Car {
// //   constructor(color, speed, engine, model, price) {
// //     this.color = color;
// //     this.speed = speed;
// //     this.engine = engine;
// //     this.model = model;
// //     this.price = price;
// //   }

// //   get_car_model() {
// //     // let year = new Date().getFullYear()
// //     console.log(this.model)
// //   }

// //   stop(){
// //     console.log('Engine Stopped!')
// //   }
// // }

// // let car1 = new Car("gray", 500, "mehran", 2017, 400000);
// // // car1.start()
// // car1.get_car_model()

// // console.log("car1 ==> ", car1);
// // car1.stop()

// // let car2 = new Car("red", 1400, "bugati", 2030, 1000000000);

// // console.log("car2 ==> ", car2);

// // constructor ke andar round brackets me parameter se value receive karte hen or jab kisi bhi class ka new instance create karte hen to uswaqt uski value () round brackets me pass karte hen isse dynamic objects create hote hen

// // instace

// class Acount {
//   #balance = 0;
//   constructor(account_no) {
//     this.account_no = account_no;
//     console.log(this.#balance)
//   }

//   showBalance(){
//   }

//   deposit(amount) {
//     this.#balance += amount;
//   }

//   withdraw(amount) {// true & false
//     if (amount > this.#balance) {
//       console.log("Insufficient Funds!");
//     } else {
//       this.#balance -= amount;
//     }
//   }
// }

// let acc1 = new Acount(20023972937);
// console.log(acc1);
// acc1.deposit(900);
// acc1.showBalance()
// acc1.withdraw(900);
// console.log(acc1);

// let ayanAccount = new Acount(29382983472934)

// let laptopAccount = new Acount(29472934234234)

// static = khud likhi hui value jo change nahi horahi
// dynamic = hum khud se nahi likh rahe hote kisi parameter se mangwa rahe hote hen

// Object Oriented Programming -> Class -> Create Objects

// class -> keyword
// this -> keyword

// class Car {
//   #fuel = 400;
//   constructor(color, tyres) {
//     this.color = color; // white
//     this.tyres = tyres; // 5
//     console.log(this.#fuel)
//   }

//   //
//   start(){
//     console.log("Start")
//   }
// }

// // instance

// let car1 = new Car("white", 5);
// console.log(car1);
// // object
// // {color : "white", tyres : 4}

// car1.start()

// let hello;

// console.log(hello) // undefiend

// class BankAccount {
//     #balance; // undefiend

//     constructor(initialBalance) {
//         this.#balance = initialBalance;
//     }

//     deposit(amount) {
//         if (amount > 0) this.#balance += amount;
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }

// let bank = new BankAccount(10)

// bank.deposit(500)

// let amount = bank.getBalance()
// // {balance : 10}
// console.log(amount)

//
// {make : "make"}

// class Vehicle {
//     constructor(make) {
//         this.make = make;
//     }

//     start() {
//         console.log(`${this.make} start ho gaya`);
//     }
// }

// class Car extends Vehicle {
//     constructor(make, model) {
//         super(make);
//         this.model = model;
//     }
// }

// let car1 = new Car("Honda", "2026")
// console.log(car1)

// class Shape {
//   area() {
//     return 0;
//   }
// }

// class Circle extends Shape {
//   constructor(radius) {
//     super();
//     this.radius = radius;
//   }

//   area() {
//     return Math.PI * this.radius * this.radius;
//   }
// }


// class Square extends Shape {
//   constructor(length, breadth) {
//     super();
//     this.length = length
//     this.breadth = breadth
//   } 

//   area() {
//     return this.length * this.breadth;
//   }
// }


// let sq1 = new Square(2, 8)

// let area = sq1.area() // 16

// console.log(area)

// javascript -> 
// absctract keyword nah hota he

// java , C++ ke andar hota he hum nahi parhen ge abstract ko