// 1. Создание переменных

let studentName = "Ясмина";
let age = 19;
let group = "ИС-23";
let averageGrade = 4.5;
let isStudent = true;
let scholarship;
let graduationDate = null;


// 2. Проверка типов данных

console.log("Первоначальные типы данных:");

console.log(typeof studentName);
console.log(typeof age);
console.log(typeof group);
console.log(typeof averageGrade);
console.log(typeof isStudent);
console.log(typeof scholarship);
console.log(typeof graduationDate);


// 3. Вывод информации на страницу

document.getElementById("studentInfo").innerHTML =
    "<p>Имя студента: " + studentName + "</p>" +
    "<p>Возраст: " + age + "</p>" +
    "<p>Группа: " + group + "</p>" +
    "<p>Средний балл: " + averageGrade + "</p>" +
    "<p>Статус обучения: " + isStudent + "</p>" +
    "<p>Стипендия: " + scholarship + "</p>" +
    "<p>Дата выпуска: " + graduationDate + "</p>";


// 4. Изменение значений переменных

age = 20;
averageGrade = 4.8;
scholarship = 25000;
graduationDate = "Июнь 2027";
isStudent = false;


// 5. Повторная проверка типов данных

console.log("Типы данных после изменений:");

console.log(typeof age);
console.log(typeof averageGrade);
console.log(typeof scholarship);
console.log(typeof graduationDate);
console.log(typeof isStudent);


// 6. Обновление информации на странице

document.getElementById("studentInfo").innerHTML =
    "<p>Имя студента: " + studentName + "</p>" +
    "<p>Возраст: " + age + "</p>" +
    "<p>Группа: " + group + "</p>" +
    "<p>Средний балл: " + averageGrade + "</p>" +
    "<p>Статус обучения: " + isStudent + "</p>" +
    "<p>Стипендия: " + scholarship + "</p>" +
    "<p>Дата выпуска: " + graduationDate + "</p>";


// 7. Исследование различий между типами данных

let firstValue = 20;
let secondValue = "20";
let thirdValue = true;
let fourthValue = false;


// Проверка типов

console.log("Типы дополнительных переменных:");

console.log(typeof firstValue);
console.log(typeof secondValue);
console.log(typeof thirdValue);
console.log(typeof fourthValue);


// Арифметические операции

console.log("Результаты сложения:");

console.log(firstValue + secondValue);
console.log(firstValue + thirdValue);
console.log(firstValue + fourthValue);