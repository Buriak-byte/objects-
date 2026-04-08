// // //1
// // // Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку. 
// // const bankAccount = {
// //     ownerName: "Andriy",
// //     accountNumber: 100,
// //     balance: 10000,
// //     deposit(depositMoney){
// //         this.balance = this.balance + depositMoney
// //     },
// //     withdraw(withdrawMoney){
// // this.balance = this.balance - withdrawMoney
// //     }
// // }
// // const confirm1 = confirm("Поповнити рахунок?")


// // if(confirm1 === true){
// //   let prompt1 = Number(prompt("На скільки бажаєте поповнити рахунок?"));
// // console.log(bankAccount.deposit(prompt1))} 
// // else if(confirm1 === false){
// // const confirm2 = confirm("Отримати готівку?");
// // if(confirm2 === true){
// // console.log(bankAccount.balance)
// // }};
// // alert("Залишок на рахунку:",`${bankAccount.balance}`)







// const bankAccount = {
//   ownerName: "Олексій",
//   accountNumber: "123456789",
//   balance: 1000,

//   deposit(amount) {
//     this.balance += amount;
//     alert(`Рахунок поповнено на ${amount} грн. Баланс: ${this.balance} грн`);
//   },

//   withdraw(amount) {
//     if (amount > this.balance) {
//       alert("Недостатньо коштів!");
//     } else {
//       this.balance -= amount;
//       alert(`Ви зняли ${amount} грн. Баланс: ${this.balance} грн`);
//     }
//   },
// };

// // Запит у користувача
// const action = confirm(
//   "Натисніть OK щоб поповнити рахунок, або Cancel щоб зняти гроші",
// );

// const amount = Number(prompt("Введіть суму:"));




//2
// Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed". Додайте до об'єкту метод, який повертає "true", якщо температура нижче 0 градусів Цельсія, та "false", якщо температура вище або рівна 0 градусів Цельсія. Температуру потрібно отримати з prompt(). Якщо метод повернув "true" вивести повідомлення “температура нижче 0 градусів Цельсія” і навпаки
// const weather = {
//   temperature: 30,
//   humidity: "30%",
//   windSpeed:" 20m/s",
//   temperatureTrueOrFalse(temperature){
//     if(temperature < 0){
//          console.log("температура нижче 0 градусів Цельсія");
//     return true
   
//     } else if(temperature >= 0){
//         return false
//     }
//   }
// };
// const promptAboutWeather = Number(prompt("Введіть температуру"));
// console.log(weather.temperatureTrueOrFalse(promptAboutWeather))
//3
// Створіть об’єкт "user", який буде мати властивості "name", "email", "password". Додайте метод "login", який буде перевіряти правильність введеного email та password. 
// const promptEmail = prompt("Введіть електрону пошту");
// const promptPassword = prompt("Введіть пароль від електроної пошти");
// const user = {
//     name: "Konstantyn",
//     email: "Bondarenko.Konstantyn2008@gmail.com",
//     password: "12131415qaz",
//     login(promptEmail, promptPassword){

//         if(user.email === promptEmail && user.password === promptPassword){
// console.log("Все ок, проходьте")
//         } else if (user.email !== promptEmail && user.password === promptPassword) {
//           console.log("У вас неправильно введена електрона пошта")
//         } else if(user.email === promptEmail && user.password !== promptPassword){
// console.log("У вас неправильно введений пароль від електроної пошти")
//         } else{
// console.log("У вас неправильно введена електрона пошта і пароль від електроної пошти")
//         }
//     }
// };


//4
// Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль. 
// const ratingOfFilm = 9;
// const movie = {
//   title: "Людина павук",
//   director: "Сем Реймі",
//   year: 2002,
//   rating: 9,
//   ratingTrueOrFalse(){
// if(this.rating > 8){
//   return true
// } else if(this.rating <= 8){
//   return false
// }
//   }
// }
// console.log(movie.ratingTrueOrFalse())