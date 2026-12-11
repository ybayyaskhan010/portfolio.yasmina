let students = [
    "Александр",
    "Мария",
    "Данияр",
    "Алина",
    "Руслан",
    "София",
    "Тимур",
    "Диана"
];

let grades = [85, 92, 45, 76, 60, 98, 35, 81];

let order = students.map((_, index) => index);

function openPage(pageId, button) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (!button) {
        button = document.querySelector(
            `.nav-btn[onclick*="${pageId}"]`
        );
    }

    if (button) button.classList.add("active");

    const titles = {
        dashboard: "Главная",
        studentsPage: "Студенты",
        performancePage: "Успеваемость",
        managementPage: "Управление",
        reportsPage: "Отчёты"
    };

    document.getElementById("pageTitle").textContent = titles[pageId];
}

function openModal(id) {
    document.getElementById(id).classList.add("show");
}

function closeModal() {
    document.getElementById("addModal").classList.remove("show");
}

function getStatus(grade) {
    if (grade >= 90) return "Отлично";
    if (grade >= 75) return "Хорошо";
    if (grade >= 50) return "Удовлетворительно";
    return "Не сдал";
}

function getStatusClass(grade) {
    if (grade >= 75) return "good";
    if (grade >= 50) return "medium";
    return "bad";
}

function createRow(index, number, showActions = false) {
    return `
        <tr>
            <td>${number}</td>
            <td>${students[index]}</td>
            <td class="grade">${grades[index]}</td>
            <td>
                <span class="status ${getStatusClass(grades[index])}">
                    ${getStatus(grades[index])}
                </span>
            </td>
            ${showActions ? `
                <td>
                    <button class="edit-btn" onclick="editFromTable(${index})">
                        Изменить оценку
                    </button>
                </td>
            ` : ""}
        </tr>
    `;
}

function updateStatistics() {
    const total = students.length;

    const sum = grades.reduce((a, b) => a + b, 0);
    const average = total ? (sum / total).toFixed(1) : 0;

    const passed = grades.filter(grade => grade >= 50).length;
    const failed = total - passed;

    document.getElementById("total").textContent = total;
    document.getElementById("average").textContent = average;
    document.getElementById("passed").textContent = passed;
    document.getElementById("failed").textContent = failed;

    document.getElementById("excellentCount").textContent =
        grades.filter(g => g >= 90).length;

    document.getElementById("goodCount").textContent =
        grades.filter(g => g >= 75 && g < 90).length;

    document.getElementById("satisfactoryCount").textContent =
        grades.filter(g => g >= 50 && g < 75).length;

    document.getElementById("failedCount").textContent =
        grades.filter(g => g < 50).length;

    document.getElementById("performanceSummary").innerHTML = `
        Всего студентов: <b>${total}</b><br>
        Средний балл группы: <b>${average}</b><br>
        Успевают: <b>${passed}</b><br>
        Не сдали: <b>${failed}</b>
    `;
}
function renderDashboard() {
    const tbody = document.getElementById("dashboardList");

    const firstStudents = order.slice(0, 5);

    tbody.innerHTML = firstStudents.map((index, i) =>
        createRow(index, i + 1)
    ).join("");
}
function renderStudents() {
    const tbody = document.getElementById("studentList");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("filterSelect").value;

    const filtered = order.filter(index => {
        const nameMatches = students[index].toLowerCase().includes(search);

        const gradeMatches =
            filter === "all" ||
            (filter === "passed" && grades[index] >= 50) ||
            (filter === "failed" && grades[index] < 50);

        return nameMatches && gradeMatches;
    });

    tbody.innerHTML = filtered.map((index, i) =>
        createRow(index, i + 1, true)
    ).join("");

    document.getElementById("studentEmpty").style.display =
        filtered.length === 0 ? "block" : "none";
}

function refresh() {
    updateStatistics();
    renderDashboard();
    renderStudents();
    updateReport();
}

function validGrade(value) {
    return value !== "" &&
        Number.isInteger(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 100;
}

function addStudent() {
    const name = document.getElementById("addName").value.trim();
    const grade = document.getElementById("addGrade").value;

    if (!name || !validGrade(grade)) {
        alert("Введите имя и целую оценку от 0 до 100.");
        return;
    }

    students.push(name);
    grades.push(Number(grade));
    order.push(students.length - 1);

    document.getElementById("addName").value = "";
    document.getElementById("addGrade").value = "";

    refresh();
    alert("Студент успешно добавлен!");
}

function addFromModal() {
    const name = document.getElementById("modalName").value.trim();
    const grade = document.getElementById("modalGrade").value;

    if (!name || !validGrade(grade)) {
        alert("Введите имя и целую оценку от 0 до 100.");
        return;
    }

    students.push(name);
    grades.push(Number(grade));
    order.push(students.length - 1);

    document.getElementById("modalName").value = "";
    document.getElementById("modalGrade").value = "";

    closeModal();
    refresh();
}

function removeByIndex(index) {
    students.splice(index, 1);
    grades.splice(index, 1);

    order = order
        .filter(i => i !== index)
        .map(i => i > index ? i - 1 : i);

    refresh();
}

function deleteStudent() {
    const number = Number(document.getElementById("deleteNumber").value);

    if (!Number.isInteger(number) || number < 1 || number > order.length) {
        alert("Укажите правильный номер студента.");
        return;
    }

    const index = order[number - 1];
    const name = students[index];

    if (confirm(`Удалить студента ${name}?`)) {
        removeByIndex(index);
        document.getElementById("deleteNumber").value = "";
        alert("Студент удалён.");
    }
}

function deleteFirst() {
    if (order.length === 0) {
        alert("Список пуст.");
        return;
    }

    removeByIndex(order[0]);
}

function deleteLast() {
    if (order.length === 0) {
        alert("Список пуст.");
        return;
    }

    removeByIndex(order[order.length - 1]);
}

// Изменяется только оценка, имя остаётся прежним.
function editFromTable(index) {
    const newGrade = prompt(
        `Введите новую оценку для ${students[index]} (от 0 до 100):`,
        grades[index]
    );

    if (newGrade === null || newGrade.trim() === "") {
        return;
    }

    if (!validGrade(newGrade)) {
        alert("Введите целое число от 0 до 100.");
        return;
    }

    grades[index] = Number(newGrade);

    refresh();

    alert(`Оценка студента ${students[index]} успешно изменена!`);
}

function editStudent() {
    const number = Number(document.getElementById("editNumber").value);
    const newGrade = document.getElementById("editGrade").value;

    if (!Number.isInteger(number) || number < 1 || number > order.length) {
        alert("Укажите правильный номер студента.");
        return;
    }

    if (!validGrade(newGrade)) {
        alert("Введите целую оценку от 0 до 100.");
        return;
    }

    const index = order[number - 1];
    const oldGrade = grades[index];

    grades[index] = Number(newGrade);

    document.getElementById("editResult").innerHTML =
        `Студент: <b>${students[index]}</b><br>
         Предыдущая оценка: <b>${oldGrade}</b><br>
         Новая оценка: <b>${newGrade}</b>`;

    document.getElementById("editNumber").value = "";
    document.getElementById("editGrade").value = "";

    refresh();
}

function correctAll() {
    const grade = document.getElementById("correctGrade").value;

    if (!validGrade(grade)) {
        alert("Введите целую оценку от 0 до 100.");
        return;
    }

    if (students.length === 0) {
        alert("Список студентов пуст.");
        return;
    }

    grades = students.map(() => Number(grade));

    document.getElementById("correctResult").innerHTML =
        `Оценка <b>${grade}</b> установлена всем студентам.`;

    refresh();
}

function sortAlphabet() {
    order.sort((a, b) => students[a].localeCompare(students[b], "ru"));
    document.getElementById("sortSelect").value = "alphabet";
    refresh();
}

function reverseOrder() {
    order.reverse();
    refresh();
}

function sortByGrade() {
    order.sort((a, b) => grades[b] - grades[a]);
    document.getElementById("sortSelect").value = "gradeHigh";
    refresh();
}

function changeSort() {
    const sort = document.getElementById("sortSelect").value;

    if (sort === "alphabet") {
        order.sort((a, b) => students[a].localeCompare(students[b], "ru"));
    } else if (sort === "gradeHigh") {
        order.sort((a, b) => grades[b] - grades[a]);
    } else if (sort === "gradeLow") {
        order.sort((a, b) => grades[a] - grades[b]);
    } else {
        order.sort((a, b) => a - b);
    }

    refresh();
}

function resetOrder() {
    order = students.map((_, index) => index);
    document.getElementById("sortSelect").value = "original";
    refresh();
}

function showCategory() {
    const category = document.getElementById("gradeCategory").value;

    const result = order.filter(index => {
        const grade = grades[index];

        if (category === "excellent") return grade >= 90;
        if (category === "good") return grade >= 75 && grade < 90;
        if (category === "satisfactory") return grade >= 50 && grade < 75;
        if (category === "failed") return grade < 50;

        return true;
    });

    document.getElementById("categoryResult").innerHTML =
        result.length
            ? result.map(i => `${students[i]} — ${grades[i]} баллов`).join("<br>")
            : "В этой категории студентов нет.";
}

function showFailed() {
    const result = order.filter(i => grades[i] < 50);

    document.getElementById("failedResult").innerHTML =
        "<b>Все неудовлетворительные оценки:</b><br>" +
        (result.length
            ? result.map(i => `${students[i]} — ${grades[i]} баллов`).join("<br>")
            : "Неудовлетворительных оценок нет.");
}

function showPassed() {
    const result = order.filter(i => grades[i] >= 50);

    document.getElementById("passedResult").innerHTML =
        "<b>Успевающие студенты:</b><br>" +
        (result.length
            ? result.map(i => `${students[i]} — ${grades[i]} баллов`).join("<br>")
            : "Успевающих студентов нет.");
}

function updateReport() {
    const total = students.length;
    const sum = grades.reduce((a, b) => a + b, 0);
    const average = total ? (sum / total).toFixed(1) : 0;

    document.getElementById("reportStatistics").innerHTML = `
        Количество студентов: <b>${total}</b><br>
        Сумма всех оценок: <b>${sum}</b><br>
        Средний балл: <b>${average}</b><br>
        Самая высокая оценка: <b>${grades.length ? Math.max(...grades) : 0}</b><br>
        Самая низкая оценка: <b>${grades.length ? Math.min(...grades) : 0}</b>
    `;
}

function generateMessages() {
    document.getElementById("messagesResult").innerHTML =
        order.map(i =>
            `${students[i]}: ${grades[i]} баллов — ${getStatus(grades[i])}`
        ).join("<br>") || "Студентов пока нет.";
}

function showFirstThree() {
    const result = order.slice(0, 3);

    document.getElementById("sliceResult").innerHTML =
        result.length
            ? result.map(i => `${students[i]} — ${grades[i]} баллов`).join("<br>")
            : "Список пуст.";
}

function showLastThree() {
    const result = order.slice(-3);

    document.getElementById("sliceResult").innerHTML =
        result.length
            ? result.map(i => `${students[i]} — ${grades[i]} баллов`).join("<br>")
            : "Список пуст.";
}

refresh();