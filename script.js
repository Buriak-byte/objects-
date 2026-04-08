//1

const bankAccount = {
  ownerName: "Andriy",
  accountNumber: "100",
  balance: 100000,

  deposit(money) {
    this.balance += money;
    alert(`Рахунок поповнено на ${money} грн. Баланс: ${this.balance} грн`);
  },

  withdraw(money) {
    if (money > this.balance) {
     
    } else {
      this.balance -= money;
      alert(`Ви зняли ${money} грн. Баланс: ${this.balance} грн`);
    }
  },
};


const action = confirm(
  "Натисніть OK щоб поповнити рахунок, або Cancel щоб зняти гроші",
);

const money = Number(prompt("Введіть суму:"));
// 2
const weather = {
  temperature: 30,
  humidity: "30%",
  windSpeed:" 20m/s",
  temperatureTrueOrFalse(temperature){
    if(temperature < 0){
         console.log("температура нижче 0 градусів Цельсія");
    return true
   
    } else if(temperature >= 0){
        return false
    }
  }
};
const promptAboutWeather = Number(prompt("Введіть температуру"));
console.log(weather.temperatureTrueOrFalse(promptAboutWeather))
// 3
const promptEmail = prompt("Введіть електрону пошту");
const promptPassword = prompt("Введіть пароль від електроної пошти");

const user = {
  name: "Konstantyn",
  email: "Bondarenko.Konstantyn2008@gmail.com",
  password: "12131415qaz",

  login(email, password) {
    if (this.email === email && this.password === password) {
      return true;
    } else {
      return false;
    }
  },
};


const result = user.login(promptEmail, promptPassword);
console.log(result);
// 4 
const ratingOfFilm = 9;
const movie = {
  title: "Людина павук",
  director: "Сем Реймі",
  year: 2002,
  rating: 9,
  ratingTrueOrFalse(){
if(this.rating > 8){
  return true
} else if(this.rating <= 8){
  return false
}
  }
}
console.log(movie.ratingTrueOrFalse())