function checkPerformance() {

    // Получение данных из HTML
    let studentName = document.getElementById("studentName").value.trim();

    let grade1Text = document.getElementById("grade1").value;
    let grade2Text = document.getElementById("grade2").value;
    let grade3Text = document.getElementById("grade3").value;
    let tasksText = document.getElementById("tasks").value;

    let grade1 = Number(grade1Text);
    let grade2 = Number(grade2Text);
    let grade3 = Number(grade3Text);
    let tasks = Number(tasksText);

    let result = document.getElementById("result");

    // Проверка правильности данных
    if (studentName === "") {
        result.innerHTML = '<p class="error">Введите имя студента!</p>';
        return;
    }

    if (
        grade1Text.trim() === "" ||
        grade2Text.trim() === "" ||
        grade3Text.trim() === "" ||
        tasksText.trim() === "" ||
        Number.isNaN(grade1) ||
        Number.isNaN(grade2) ||
        Number.isNaN(grade3) ||
        Number.isNaN(tasks)
    ) {
        result.innerHTML = '<p class="error">Заполните все числовые поля!</p>';
        return;
    }

    if (
        grade1 < 0 || grade1 > 100 ||
        grade2 < 0 || grade2 > 100 ||
        grade3 < 0 || grade3 > 100
    ) {
        result.innerHTML = '<p class="error">Оценки должны быть от 0 до 100!</p>';
        return;
    }

    if (tasks < 0 || tasks > 10 || !Number.isInteger(tasks)) {
        result.innerHTML = '<p class="error">Количество заданий должно быть целым числом от 0 до 10!</p>';
        return;
    }

    // Расчёт среднего балла
    let averageGrade = (grade1 + grade2 + grade3) / 3;

    // Определение уровня успеваемости
    let performanceLevel;

    if (averageGrade >= 90) {
        performanceLevel = "Отлично";
    } else if (averageGrade >= 75) {
        performanceLevel = "Хорошо";
    } else if (averageGrade >= 50) {
        performanceLevel = "Удовлетворительно";
    } else {
        performanceLevel = "Неудовлетворительно";
    }

    // Проверка права на стипендию
    let scholarshipStatus;

    if (averageGrade >= 75) {
        if (tasks === 10) {
            scholarshipStatus = "Может претендовать на стипендию";
        } else {
            scholarshipStatus = "Необходимо завершить оставшиеся задания";
        }
    } else {
        scholarshipStatus = "Стипендия не назначается";
    }

    // Формирование рекомендаций
    let recommendation;

    switch (performanceLevel) {
        case "Отлично":
            recommendation = "Продолжайте обучение в том же темпе";
            break;

        case "Хорошо":
            recommendation = "Попробуйте улучшить результаты до отличного уровня";
            break;

        case "Удовлетворительно":
            recommendation = "Рекомендуется повторить сложные темы";
            break;

        case "Неудовлетворительно":
            recommendation = "Необходимо повторить материал и пересдать задания";
            break;

        default:
            recommendation = "Уровень не определён";
    }

    // Проверка академической задолженности
    let debtStatus = tasks === 10
        ? "Задолженностей нет"
        : "Есть невыполненные задания";

    // Вывод результатов
    result.innerHTML = `
        <h2>Результаты успеваемости</h2>

        <div class="result-item">
            <b>Студент:</b> ${studentName}
        </div>

        <div class="result-item">
            <b>Средний балл:</b> ${averageGrade.toFixed(2)}
        </div>

        <div class="result-item">
            <b>Уровень успеваемости:</b>
            <span class="success">${performanceLevel}</span>
        </div>

        <div class="result-item">
            <b>Выполнено заданий:</b> ${tasks} из 10
        </div>

        <div class="result-item">
            <b>Стипендия:</b> ${scholarshipStatus}
        </div>

        <div class="result-item">
            <b>Академическая задолженность:</b> ${debtStatus}
        </div>

        <div class="result-item">
            <b>Рекомендация:</b> ${recommendation}
        </div>
    `;
}