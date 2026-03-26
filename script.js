//1
// Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку. 
const bankAccount = {
    ownerName: "Andriy",
    accountNumber: 100,
    balance: 10000,
    deposit(depositMoney){
        this.balance = this.balance + depositMoney
    },
    withdraw(withdrawMoney){
this.balance = this.balance - withdrawMoney
    }
}
const confirmPopovnennyaRahunku = confirm("поповнити рахунок?");
const confirmOtrumatyHotivku = confirm("отримати готівку?")
if(confirmPopovnennyaRahunku === true){
    prompt("сума:"`${deposit(100)}`);
    
}; else(confirmOtrumatyHotivku === true) {
prompt("ось готівка:"`${balance}`);
}












