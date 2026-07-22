const bankAccount = {
 ownerName:"Alfa", 
 accountNumber:21312442334, 
 balance:12343,
 deposit(){
    if(confirm("желаете пополнить счет?")){
        const money = Number(prompt("введите сумму полнения"))
    this.balance +=money
    return `на рахунку ${this.balance} грошей`
    }   
 },
withdraw(){
    if(confirm("сколько желаете списаться?")){
        const delMoney = Number(prompt("умма вывода"))
    if(this.balance > delMoney){
        this.balance - delMoney
        return `на рахунку ${this.balance} грошей`
    }  
}  
}
}

console.log(bankAccount.deposit());
console.log(bankAccount.withdraw());


// Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed". Додайте до об'єкту метод, який повертає "true", якщо температура нижче 0 градусів Цельсія, та "false", якщо температура вище або рівна 0 градусів Цельсія. Температуру потрібно отримати з prompt(). Якщо метод повернув "true" вивести повідомлення “температура нижче 0 градусів Цельсія” і навпаки


const weather = {
    temperature:17,
    humidity:"dirty",
    windSpeed:5,

    Frozen: function(){
        if(this.temperature > 0){
            return true
        }
        else{
            return false
        }
    }   
}

let temp = Number(prompt("введите градусы"));

weather.temperature = temp

if (weather.Frozen()) {
  alert("Температура выше 0 ");
} else {
  alert("Температура ниже или ровна 0 ");
}



const movie = {
    title: "Inception",
    director: "Nolan",
    year: 2010,
    rating: 8.8,

    isHighlyRated() {
        return this.rating > 8;
    }
};

// Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль. 



console.log("title:", movie.title);
console.log("director:", movie.director);
console.log("year:", movie.year);
console.log("rating:", movie.rating);

console.log("Рейтинг вище 8?:", movie.isHighlyRated());

const user = {
    name: "Олексій",
    email: "alex@example.com",
    password: "SuperSecurePassword123",

    login(enteredEmail, enteredPassword) {

        if (enteredEmail === this.email && enteredPassword === this.password) {
            console.log( `правильный пароль и логин ${this.name}`);
            return true;
        } else {
            console.log("Неправильний email або пароль.");
            return false;
        }
    }
};
