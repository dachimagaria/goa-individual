// 1
let checkNumber = function(number) {
    if (number > 0) {
        console.log("Positive");
    } else if (number < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
};

//////////////////////////

// 2
let calculatePrice = function(price, discount) {
    return price - discount;
};

//////////////////////////

// 3
let checkAge = (age) => age >= 18 ? "Adult" : "Minor";

//////////////////////////

// 4
let triangleArea = (base, height) => (base * height) / 2;

//////////////////////////

// 5
let getFullName = (firstName, lastName, age) => `${firstName} ${lastName} ${age}`;


//////////////////////////

// 6
let findBigger = (num1, num2) => num1 > num2 ? num1 : num2;

//////////////////////////

// 7
let checkWord = (word) => word.length > 5 ? "Long Word" : "Short Word";

//////////////////////////

// 8
let getGrade = (grade) => grade >= 90 ? "A" : grade >= 80 ? "B" : grade >= 70 ? "C" : "D";

//////////////////////////

// 9
let calculateSalary = (salary, bonus) => bonus > 0 ? salary + bonus : salary;

//////////////////////////

// 10
let checkPassword = (password) => password.length >= 8 ? "Strong Password" : "Weak Password";