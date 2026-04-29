// console.log("Javascript Working!")

// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }
// let user1 = {
//     name  : "Kashan",
//     email : "kashan@gmail.com"
// }

// let balance = 9200

// class Animal {
//     eat() {
//         console.log("Khana kha raha hai");
//     }
// }

// class Dog extends Animal {
//     // let eat()
// }
// class Cat extends Animal {}

// class Car {
//   constructor(color, speed, engine, model, price) {
//     this.color = color;
//     this.speed = speed;
//     this.engine = engine;
//     this.model = model;
//     this.price = price;
//   }

//   get_car_model() {
//     // let year = new Date().getFullYear()
//     console.log(this.model)
//   }

//   stop(){
//     console.log('Engine Stopped!')
//   }
// }

// let car1 = new Car("gray", 500, "mehran", 2017, 400000);
// // car1.start()
// car1.get_car_model()

// console.log("car1 ==> ", car1);
// car1.stop()

// let car2 = new Car("red", 1400, "bugati", 2030, 1000000000);

// console.log("car2 ==> ", car2);

// constructor ke andar round brackets me parameter se value receive karte hen or jab kisi bhi class ka new instance create karte hen to uswaqt uski value () round brackets me pass karte hen isse dynamic objects create hote hen

// instace

class Acount {
  #balance = 0;
  constructor(account_no) {
    this.account_no = account_no;
    console.log(this.#balance)
  }

  showBalance(){
  }

  deposit(amount) {
    this.#balance += amount;
  }

  withdraw(amount) {// true & false
    if (amount > this.#balance) {
      console.log("Insufficient Funds!");
    } else {
      this.#balance -= amount;
    }
  }
}

let acc1 = new Acount(20023972937);
console.log(acc1);
acc1.deposit(900);
acc1.showBalance()
acc1.withdraw(900);
console.log(acc1);

let ayanAccount = new Acount(29382983472934)

let laptopAccount = new Acount(29472934234234)
