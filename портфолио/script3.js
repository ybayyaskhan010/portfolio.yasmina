// ИНФОРМАЦИЯ О СТУДЕНТЕ

let studentName = "Имя студента";

let grade1 = 85;
let grade2 = 70;
let grade3 = 90;

let totalTasks = 10;
let completedTasks = 8;

let passingScore = 70;


// АРИФМЕТИЧЕСКИЕ ОПЕРАТОРЫ

let totalGrade = grade1 + grade2 + grade3;

let averageGrade = totalGrade / 3;

let remainingTasks = totalTasks - completedTasks;

let completionPercent = (completedTasks / totalTasks) * 100;

let gradeRemainder = totalGrade % 3;

console.log("Сумма оценок:", totalGrade);
console.log("Средний балл:", averageGrade);
console.log("Невыполненные задания:", remainingTasks);
console.log("Процент выполнения:", completionPercent + "%");
console.log("Остаток от деления:", gradeRemainder);


// ОПЕРАТОРЫ ПРИСВАИВАНИЯ

completedTasks += 1;

let bonusPoints = 10;
grade3 += bonusPoints;

let penaltyPoints = 5;
grade2 -= penaltyPoints;


// Пересчёт результатов

totalGrade = grade1 + grade2 + grade3;

averageGrade = totalGrade / 3;

remainingTasks = totalTasks - completedTasks;

completionPercent = (completedTasks / totalTasks) * 100;

console.log("Новые результаты:");
console.log("Сумма оценок:", totalGrade);
console.log("Средний балл:", averageGrade);
console.log("Невыполненные задания:", remainingTasks);
console.log("Процент выполнения:", completionPercent + "%");


// Проверка операторов *= и /=

let testNumber = 20;

testNumber *= 2;
console.log("После умножения:", testNumber);

testNumber /= 2;
console.log("После деления:", testNumber);


// ОПЕРАТОРЫ СРАВНЕНИЯ

let isPassed = averageGrade >= passingScore;

let isExcellent = averageGrade > 85;

let hasRemainingTasks = remainingTasks > 0;

let allTasksCompleted = completedTasks === totalTasks;

let isBelowMaximum = averageGrade < 100;

let isNotMinimum = averageGrade !== 0;

console.log("Успешная сдача:", isPassed);
console.log("Отличный результат:", isExcellent);
console.log("Есть невыполненные задания:", hasRemainingTasks);
console.log("Все задания выполнены:", allTasksCompleted);
console.log("Средний балл меньше 100:", isBelowMaximum);
console.log("Средний балл не равен 0:", isNotMinimum);


// ЛОГИЧЕСКИЕ ОПЕРАТОРЫ

let canPass = averageGrade >= 70 && completedTasks >= 8;

let needsHelp = averageGrade < 70 || completedTasks < 5;

let hasIncompleteWork = !allTasksCompleted;

let getsBonus = averageGrade >= 85 && allTasksCompleted;

console.log("Может успешно завершить обучение:", canPass);
console.log("Требуется дополнительная помощь:", needsHelp);
console.log("Есть незавершённые задания:", hasIncompleteWork);
console.log("Получает поощрение:", getsBonus);


// ВЫВОД РЕЗУЛЬТАТОВ НА СТРАНИЦУ

document.getElementById("result").innerHTML = `

    <h2>Информация о студенте</h2>

    <div class="info">
        <b>Имя студента:</b> ${studentName}<br><br>
        <b>Оценка 1:</b> ${grade1}<br>
        <b>Оценка 2:</b> ${grade2}<br>
        <b>Оценка 3:</b> ${grade3}
    </div>

    <h2>Итоговые вычисления</h2>

    <div class="result-item">
        Сумма оценок:
        <span class="value">${totalGrade}</span>
    </div>

    <div class="result-item">
        Средний балл:
        <span class="value">${averageGrade.toFixed(2)}</span>
    </div>

    <div class="result-item">
        Невыполненные задания:
        <span class="value">${remainingTasks}</span>
    </div>

    <div class="result-item">
        Процент выполнения:
        <span class="value">${completionPercent}%</span>
    </div>

    <div class="result-item">
        Остаток от деления:
        <span class="value">${gradeRemainder}</span>
    </div>

    <h2>Проверка условий</h2>

    <div class="result-item">
        Успешная сдача:
        <span class="value">${isPassed}</span>
    </div>

    <div class="result-item">
        Отличный результат:
        <span class="value">${isExcellent}</span>
    </div>

    <div class="result-item">
        Есть невыполненные задания:
        <span class="value">${hasRemainingTasks}</span>
    </div>

    <div class="result-item">
        Все задания выполнены:
        <span class="value">${allTasksCompleted}</span>
    </div>

    <div class="result-item">
        Средний балл меньше 100:
        <span class="value">${isBelowMaximum}</span>
    </div>

    <div class="result-item">
        Средний балл не равен 0:
        <span class="value">${isNotMinimum}</span>
    </div>

    <h2>Логические проверки</h2>

    <div class="result-item">
        Может успешно завершить обучение:
        <span class="value">${canPass}</span>
    </div>

    <div class="result-item">
        Требуется дополнительная помощь:
        <span class="value">${needsHelp}</span>
    </div>

    <div class="result-item">
        Есть незавершённые задания:
        <span class="value">${hasIncompleteWork}</span>
    </div>

    <div class="result-item">
        Получает дополнительное поощрение:
        <span class="value">${getsBonus}</span>
    </div>

        <div class="status">
        ${canPass ? "Студент успешно проходит обучение!" : "Студенту необходимо улучшить результаты."}
    </div>

`;