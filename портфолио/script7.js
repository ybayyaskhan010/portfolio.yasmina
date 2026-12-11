/* =====================================
   1. ПЕРВЫЙ ОБЪЕКТ STUDENT
===================================== */

let student = {
    name: "Александр",
    age: 18,
    group: "ИС-31",
    grade: 85,
    isActive: true,

    showInfo() {
        console.log(this.name, this.group, this.grade);
    },

    isPassed() {
        return this.grade >= 50;
    }
};

console.log("Первоначальный объект:", student);
console.log("Имя:", student.name);
console.log("Оценка:", student["grade"]);

student.age = 19;
student.email = "alexandr@mail.com";
delete student.isActive;

console.log("Обновлённый объект:", student);

student.showInfo();
console.log("Сдал:", student.isPassed());

student.grade = 40;
student.showInfo();
console.log("Сдал после изменения:", student.isPassed());


/* =====================================
   2. РОДИТЕЛЬСКИЙ КЛАСС PERSON
===================================== */

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    showBasicInfo() {
        return `${this.name}, ${this.age} лет`;
    }
}


/* =====================================
   3. КЛАСС STUDENT
===================================== */

class Student extends Person {
    constructor(name, age, group, grade) {
        super(name, age);

        this.id = Student.nextId++;
        this.group = group;
        this.grade = grade;
    }

    showInfo() {
        return `${this.name} | ${this.group} | ${this.grade} баллов`;
    }

    isPassed() {
        return this.grade >= 50;
    }

    getPerformanceLevel() {
        if (this.grade >= 90) {
            return "Отлично";
        } else if (this.grade >= 75) {
            return "Хорошо";
        } else if (this.grade >= 50) {
            return "Удовлетворительно";
        } else {
            return "Неудовлетворительно";
        }
    }

    updateGrade(newGrade) {
        if (
            Number.isInteger(newGrade) &&
            newGrade >= 0 &&
            newGrade <= 100
        ) {
            this.grade = newGrade;
            return true;
        }

        return false;
    }

    updateInfo(name, age, group, grade) {
        if (
            !name.trim() ||
            !group.trim() ||
            !Number.isInteger(age) ||
            age < 1 ||
            !this.isValidGrade(grade)
        ) {
            return false;
        }

        this.name = name.trim();
        this.age = age;
        this.group = group.trim();
        this.grade = grade;

        return true;
    }

    isValidGrade(grade) {
        return Number.isInteger(grade) &&
            grade >= 0 &&
            grade <= 100;
    }
}

Student.nextId = 1;


/* =====================================
   4. СОЗДАНИЕ СТУДЕНТОВ
===================================== */

let students = [
    new Student("Александр", 18, "ИС-31", 85),
    new Student("Мария", 19, "ИС-31", 92),
    new Student("Данияр", 18, "ИС-31", 45),
    new Student("Алина", 19, "ИС-32", 76),
    new Student("Руслан", 18, "ИС-32", 60),
    new Student("София", 19, "ИС-33", 98),
    new Student("Тимур", 18, "ИС-33", 35),
    new Student("Диана", 19, "ИС-32", 81)
];

students.forEach(student => {
    console.log(student.showInfo());
});

let failedStudents = students.filter(student => student.grade < 50);
let foundStudent = students.find(student => student.name === "Мария");
let studentNames = students.map(student => student.name);

console.log("Не сдали:", failedStudents);
console.log("Найденный студент:", foundStudent);
console.log("Имена студентов:", studentNames);


/* =====================================
   5. КЛАСС TEACHER
===================================== */

class Teacher extends Person {
    constructor(name, age, subject, experience) {
        super(name, age);

        this.subject = subject;
        this.experience = experience;
    }

    showInfo() {
        return `${this.name} | ${this.subject} | Стаж: ${this.experience} лет`;
    }

    assignGrade(student, grade) {
        if (student.updateGrade(grade)) {
            return {
                success: true,
                message: `Преподаватель ${this.name} назначил студенту ${student.name} оценку ${grade}.`
            };
        }

        return {
            success: false,
            message: "Ошибка! Оценка должна быть целым числом от 0 до 100."
        };
    }
}


/* =====================================
   6. СОЗДАНИЕ ПРЕПОДАВАТЕЛЕЙ
===================================== */

let teachers = [
    new Teacher("Анна", 30, "JavaScript", 5),
    new Teacher("Сергей", 35, "Информатика", 10),
    new Teacher("Елена", 28, "Веб-разработка", 4)
];

console.log(teachers[0].showInfo());
console.log(teachers[0].showBasicInfo());
console.log(students[0].showBasicInfo());

console.log(teachers[0].assignGrade(students[0], 95));


/* =====================================
   7. КЛАСС JOURNAL
===================================== */

class Journal {
    constructor() {
        this.students = [];
    }

    addStudent(student) {
        if (!(student instanceof Student)) {
            return false;
        }

        if (this.findStudent(student.name)) {
            return false;
        }

        this.students.push(student);
        return true;
    }

    removeStudent(name) {
        const index = this.students.findIndex(
            student => student.name.toLowerCase() === name.toLowerCase()
        );

        if (index === -1) {
            return false;
        }

        this.students.splice(index, 1);
        return true;
    }

    removeStudentById(id) {
        const index = this.students.findIndex(
            student => student.id === Number(id)
        );

        if (index === -1) {
            return false;
        }

        this.students.splice(index, 1);
        return true;
    }

    findStudent(name) {
        return this.students.find(
            student => student.name.toLowerCase() === name.toLowerCase()
        );
    }

    findStudentById(id) {
        return this.students.find(
            student => student.id === Number(id)
        );
    }

    getAverageGrade() {
        if (this.students.length === 0) {
            return 0;
        }

        const sum = this.students.reduce(
            (total, student) => total + student.grade, 0
        );

        return Number((sum / this.students.length).toFixed(1));
    }

    getFailedStudents() {
        return this.students.filter(student => student.grade < 50);
    }

    getAllStudents() {
        return this.students;
    }

    getPassedStudents() {
        return this.students.filter(student => student.isPassed());
    }

    getTotalGrades() {
        return this.students.reduce(
            (total, student) => total + student.grade, 0
        );
    }

    getMaxGrade() {
        if (this.students.length === 0) return 0;

        return Math.max(...this.students.map(student => student.grade));
    }

    getMinGrade() {
        if (this.students.length === 0) return 0;

        return Math.min(...this.students.map(student => student.grade));
    }
}


/* =====================================
   8. СОЗДАНИЕ ЖУРНАЛА
===================================== */

let journal = new Journal();

students.forEach(student => {
    journal.addStudent(student);
});

console.log("Журнал:", journal.getAllStudents());


/* =====================================
   9. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
===================================== */

function validGrade(value) {
    return value !== "" &&
        Number.isInteger(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 100;
}

function validAge(value) {
    return value !== "" &&
        Number.isInteger(Number(value)) &&
        Number(value) >= 1;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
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

function getCategoryStudents(category) {
    return journal.getAllStudents().filter(student => {
        if (category === "excellent") {
            return student.grade >= 90;
        }

        if (category === "good") {
            return student.grade >= 75 && student.grade < 90;
        }

        if (category === "satisfactory") {
            return student.grade >= 50 && student.grade < 75;
        }

        if (category === "failed") {
            return student.grade < 50;
        }

        return true;
    });
}


/* =====================================
   10. ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
===================================== */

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

    if (button) {
        button.classList.add("active");
    }

    const titles = {
        dashboard: "Главная",
        studentsPage: "Студенты и управление",
        performancePage: "Успеваемость",
        teachersPage: "Преподаватели",
        reportsPage: "Отчёты"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageId] || "Электронный журнал";
}


/* =====================================
   11. МОДАЛЬНЫЕ ОКНА
===================================== */

function openModal(id) {
    document.getElementById(id).classList.add("show");
}

function closeModal() {
    document.getElementById("addModal").classList.remove("show");
}

function closeEditModal() {
    document.getElementById("editModal").classList.remove("show");
}


/* =====================================
   12. ОТОБРАЖЕНИЕ ТАБЛИЦЫ
===================================== */

function createRow(student, number, showActions = false) {
    return `
        <tr>
            <td>${number}</td>
            <td><b>${escapeHTML(student.name)}</b></td>
            <td>${student.age}</td>
            <td>${escapeHTML(student.group)}</td>
            <td class="grade">${student.grade}</td>
            <td>${getStatus(student.grade)}</td>
            <td>
                <span class="status ${getStatusClass(student.grade)}">
                    ${student.isPassed() ? "Сдал" : "Не сдал"}
                </span>
            </td>
            ${showActions ? `
                <td>
                    <button class="edit-btn"
                        onclick="openStudentEdit(${student.id})">
                        Изменить
                    </button>

                    <button class="delete-btn"
                        onclick="removeStudent(${student.id})">
                        Удалить
                    </button>
                </td>
            ` : ""}
        </tr>
    `;
}

function renderStudents() {
    const tbody = document.getElementById("studentList");

    const search = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const filter = document.getElementById("filterSelect").value;
    const sort = document.getElementById("sortSelect").value;

    let list = [...journal.getAllStudents()];

    list = list.filter(student => {
        const nameMatches = student.name.toLowerCase().includes(search);

        const gradeMatches =
            filter === "all" ||
            (filter === "passed" && student.grade >= 50) ||
            (filter === "failed" && student.grade < 50);

        return nameMatches && gradeMatches;
    });

    if (sort === "alphabet") {
        list.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    }

    if (sort === "gradeHigh") {
        list.sort((a, b) => b.grade - a.grade);
    }

    if (sort === "gradeLow") {
        list.sort((a, b) => a.grade - b.grade);
    }

    tbody.innerHTML = list.map((student, index) =>
        createRow(student, index + 1, true)
    ).join("");

    document.getElementById("studentEmpty").style.display =
        list.length === 0 ? "block" : "none";
}


/* =====================================
   13. ГЛАВНАЯ СТРАНИЦА
===================================== */

function renderDashboard() {
    const tbody = document.getElementById("dashboardList");

    const lastStudents = journal.getAllStudents().slice(-5).reverse();

    tbody.innerHTML = lastStudents.length
        ? lastStudents.map((student, index) =>
            `
            <tr>
                <td>${index + 1}</td>
                <td><b>${escapeHTML(student.name)}</b></td>
                <td>${escapeHTML(student.group)}</td>
                <td class="grade">${student.grade}</td>
                <td>
                    <span class="status ${getStatusClass(student.grade)}">
                        ${student.isPassed() ? "Сдал" : "Не сдал"}
                    </span>
                </td>
            </tr>
            `
        ).join("")
        : `<tr><td colspan="5" class="empty">Студентов пока нет.</td></tr>`;

    const container = document.getElementById("dashboardCategories");

    const categories = [
        { name: "Отлично", key: "excellent", color: "fill-green" },
        { name: "Хорошо", key: "good", color: "fill-blue" },
        { name: "Удовлетворительно", key: "satisfactory", color: "fill-orange" },
        { name: "Неудовлетворительно", key: "failed", color: "fill-red" }
    ];

    const total = journal.getAllStudents().length;

    container.innerHTML = categories.map(category => {
        const count = getCategoryStudents(category.key).length;

        const percent = total ? count / total * 100 : 0;

        return `
            <div class="progress-item">
                <div class="progress-info">
                    <span>${category.name}</span>
                    <span>${count} чел.</span>
                </div>

                <div class="progress-bar">
                    <div class="progress-fill ${category.color}"
                        style="width:${percent}%"></div>
                </div>
            </div>
        `;
    }).join("");
}


/* =====================================
   14. ОБЩАЯ СТАТИСТИКА
===================================== */

function updateStatistics() {
    const all = journal.getAllStudents();

    const total = all.length;
    const passed = journal.getPassedStudents().length;
    const failed = journal.getFailedStudents().length;

    document.getElementById("total").textContent = total;
    document.getElementById("average").textContent = journal.getAverageGrade();
    document.getElementById("passed").textContent = passed;
    document.getElementById("failed").textContent = failed;

    document.getElementById("studentTotal").textContent = total;
    document.getElementById("studentAverage").textContent = journal.getAverageGrade();

    document.getElementById("excellentCount").textContent =
        getCategoryStudents("excellent").length;

    document.getElementById("goodCount").textContent =
        getCategoryStudents("good").length;

    document.getElementById("satisfactoryCount").textContent =
        getCategoryStudents("satisfactory").length;

    document.getElementById("failedCount").textContent = failed;

    document.getElementById("performanceSummary").innerHTML = `
        Количество студентов: <b>${total}</b><br>
        Средний балл группы: <b>${journal.getAverageGrade()}</b><br>
        Успевают: <b>${passed}</b><br>
        Не сдали: <b>${failed}</b><br>
        Всего преподавателей: <b>${teachers.length}</b>
    `;

    const totalTeachers = teachers.length;

    document.getElementById("teacherTotal").textContent = totalTeachers;

    document.getElementById("subjectTotal").textContent =
        new Set(teachers.map(teacher => teacher.subject)).size;

    updateReport();
    renderDashboard();
}


/* =====================================
   15. ОБНОВЛЕНИЕ СПИСКОВ ВЫБОРА
===================================== */

function updateSelects() {
    const studentSelects = [
        "editStudentSelect",
        "teacherStudent"
    ];

    studentSelects.forEach(id => {
        const select = document.getElementById(id);
        const previousValue = select.value;

        select.innerHTML = "";

        journal.getAllStudents().forEach(student => {
            const option = document.createElement("option");

            option.value = student.id;
            option.textContent = student.name;

            select.appendChild(option);
        });

        if (
            [...select.options].some(option => option.value === previousValue)
        ) {
            select.value = previousValue;
        }
    });

    const teacherSelect = document.getElementById("teacherSelect");

    teacherSelect.innerHTML = "";

    teachers.forEach((teacher, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = `${teacher.name} — ${teacher.subject}`;

        teacherSelect.appendChild(option);
    });
}


/* =====================================
   16. ДОБАВЛЕНИЕ СТУДЕНТА
===================================== */

function createNewStudent(name, age, group, grade) {
    name = name.trim();
    group = group.trim();

    if (!name || !group || !validAge(age) || !validGrade(grade)) {
        return {
            success: false,
            message: "Заполните все поля правильно. Оценка: от 0 до 100."
        };
    }

    if (journal.findStudent(name)) {
        return {
            success: false,
            message: "Студент с таким именем уже существует."
        };
    }

    const newStudent = new Student(
        name,
        Number(age),
        group,
        Number(grade)
    );

    if (!journal.addStudent(newStudent)) {
        return {
            success: false,
            message: "Не удалось добавить студента."
        };
    }

    refresh();

    return {
        success: true,
        message: `Студент ${name} успешно добавлен!`
    };
}

function addStudent() {
    const result = createNewStudent(
        document.getElementById("quickName").value,
        document.getElementById("quickAge").value,
        document.getElementById("quickGroup").value,
        document.getElementById("quickGrade").value
    );

    document.getElementById("addResult").textContent = result.message;

    if (result.success) {
        document.getElementById("quickName").value = "";
        document.getElementById("quickAge").value = "";
        document.getElementById("quickGroup").value = "";
        document.getElementById("quickGrade").value = "";
    }
}

function addFromModal() {
    const result = createNewStudent(
        document.getElementById("modalName").value,
        document.getElementById("modalAge").value,
        document.getElementById("modalGroup").value,
        document.getElementById("modalGrade").value
    );

    if (result.success) {
        closeModal();

        document.getElementById("modalName").value = "";
        document.getElementById("modalAge").value = "";
        document.getElementById("modalGroup").value = "";
        document.getElementById("modalGrade").value = "";
    }

    alert(result.message);
}


/* =====================================
   17. УДАЛЕНИЕ СТУДЕНТА
===================================== */

function deleteStudent() {
    const name = document.getElementById("deleteName").value.trim();

    if (!name) {
        alert("Введите имя студента.");
        return;
    }

    const student = journal.findStudent(name);

    if (!student) {
        alert("Студент не найден.");
        return;
    }

    if (confirm(`Удалить студента ${student.name}?`)) {
        journal.removeStudent(student.name);

        document.getElementById("deleteName").value = "";

        document.getElementById("addResult").textContent =
            `Студент ${student.name} удалён из журнала.`;

        refresh();
    }
}

function removeStudent(id) {
    const student = journal.findStudentById(id);

    if (!student) return;

    if (confirm(`Удалить студента ${student.name}?`)) {
        journal.removeStudentById(id);
        refresh();
    }
}


/* =====================================
   18. РЕДАКТИРОВАНИЕ ДАННЫХ СТУДЕНТА
===================================== */

function openStudentEdit(id) {
    const student = journal.findStudentById(id);

    if (!student) return;

    document.getElementById("editStudentId").value = student.id;
    document.getElementById("editName").value = student.name;
    document.getElementById("editAge").value = student.age;
    document.getElementById("editGroup").value = student.group;
    document.getElementById("editStudentGrade").value = student.grade;

    openModal("editModal");
}

function saveStudentEdit() {
    const id = document.getElementById("editStudentId").value;

    const student = journal.findStudentById(id);

    if (!student) return;

    const name = document.getElementById("editName").value.trim();
    const age = Number(document.getElementById("editAge").value);
    const group = document.getElementById("editGroup").value.trim();
    const grade = Number(document.getElementById("editStudentGrade").value);

    const anotherStudent = journal.findStudent(name);

    if (anotherStudent && anotherStudent.id !== student.id) {
        alert("Студент с таким именем уже существует.");
        return;
    }

    const result = student.updateInfo(name, age, group, grade);

    if (!result) {
        alert("Проверьте правильность введённых данных.");
        return;
    }

    closeEditModal();
    refresh();

    alert("Информация о студенте успешно изменена!");
}


/* =====================================
   19. ИЗМЕНЕНИЕ ОЦЕНКИ
===================================== */

function editStudent() {
    const id = document.getElementById("editStudentSelect").value;
    const gradeValue = document.getElementById("editGrade").value;

    if (!id || gradeValue === "" || !validGrade(gradeValue)) {
        alert("Выберите студента и введите оценку от 0 до 100.");
        return;
    }

    const student = journal.findStudentById(id);

    if (!student) return;

    const oldGrade = student.grade;
    const result = student.updateGrade(Number(gradeValue));

    if (!result) {
        alert("Некорректная оценка.");
        return;
    }

    document.getElementById("editResult").innerHTML = `
        Студент: <b>${escapeHTML(student.name)}</b><br>
        Предыдущая оценка: <b>${oldGrade}</b><br>
        Новая оценка: <b>${student.grade}</b><br>
        Результат: <b>Оценка успешно изменена!</b>
    `;

    document.getElementById("editGrade").value = "";

    refresh();
}


/* =====================================
   20. ИЗМЕНЕНИЕ ОЦЕНКИ ВСЕМ СТУДЕНТАМ
===================================== */

function changeAllGrades() {
    const value = document.getElementById("allGrade").value;

    if (!validGrade(value)) {
        alert("Введите целое число от 0 до 100.");
        return;
    }

    const all = journal.getAllStudents();

    if (all.length === 0) {
        alert("В журнале нет студентов.");
        return;
    }

    const grade = Number(value);

    all.forEach(student => {
        student.updateGrade(grade);
    });

    document.getElementById("allGradeResult").innerHTML = `
        <b>Массовое изменение выполнено!</b><br>
        Новая оценка: <b>${grade}</b><br>
        Количество студентов: <b>${all.length}</b>
    `;

    document.getElementById("allGrade").value = "";

    refresh();
}


/* =====================================
   21. СОРТИРОВКА
===================================== */

function sortAlphabet() {
    document.getElementById("sortSelect").value = "alphabet";
    renderStudents();
}

function sortByGrade() {
    document.getElementById("sortSelect").value = "gradeHigh";
    renderStudents();
}

function reverseOrder() {
    journal.getAllStudents().reverse();
    document.getElementById("sortSelect").value = "original";
    renderStudents();
}

function resetOrder() {
    journal.getAllStudents().sort((a, b) => a.id - b.id);

    document.getElementById("sortSelect").value = "original";

    renderStudents();
}


/* =====================================
   22. АНАЛИЗ УСПЕВАЕМОСТИ
===================================== */

function showCategory() {
    const category = document.getElementById("gradeCategory").value;

    const result = getCategoryStudents(category);

    const container = document.getElementById("categoryResult");

    if (result.length === 0) {
        container.textContent = "В этой категории студентов нет.";
        return;
    }

    container.innerHTML = `
        <b>Количество студентов: ${result.length}</b><br><br>
        ${result.map(student =>
            `${escapeHTML(student.name)} — ${student.grade} баллов (${student.getPerformanceLevel()})`
        ).join("<br>")}
    `;
}

function showFailedStudents() {
    const result = journal.getFailedStudents();

    const container = document.getElementById("failedResult");

    if (result.length === 0) {
        container.textContent = "Неудовлетворительных оценок нет.";
        return;
    }

    container.innerHTML = `
        <b>Все студенты с неудовлетворительными оценками:</b><br><br>
        ${result.map((student, index) =>
            `${index + 1}. ${escapeHTML(student.name)} — ${escapeHTML(student.group)}, оценка: ${student.grade}`
        ).join("<br>")}
    `;
}

function renderGradeDistribution() {
    const categories = [
        { name: "Отлично", key: "excellent", color: "fill-green" },
        { name: "Хорошо", key: "good", color: "fill-blue" },
        { name: "Удовлетворительно", key: "satisfactory", color: "fill-orange" },
        { name: "Неудовлетворительно", key: "failed", color: "fill-red" }
    ];

    const total = journal.getAllStudents().length;

    document.getElementById("gradeDistribution").innerHTML =
        categories.map(category => {
            const count = getCategoryStudents(category.key).length;
            const percent = total ? count / total * 100 : 0;

            return `
                <div class="progress-item">
                    <div class="progress-info">
                        <span>${category.name}</span>
                        <span>${count} студентов</span>
                    </div>

                    <div class="progress-bar">
                        <div class="progress-fill ${category.color}"
                            style="width:${percent}%"></div>
                    </div>
                </div>
            `;
        }).join("");
}


/* =====================================
   23. ПРЕПОДАВАТЕЛИ
===================================== */

function renderTeachers() {
    const container = document.getElementById("teacherList");

    container.innerHTML = teachers.map(teacher => `
        <div class="teacher-card">
            <div class="teacher-avatar">
                ${escapeHTML(teacher.name.charAt(0))}
            </div>

            <h3>${escapeHTML(teacher.name)}</h3>

            <p>Предмет: <b>${escapeHTML(teacher.subject)}</b></p>
            <p>Стаж работы: <b>${teacher.experience} лет</b></p>
            <p>Возраст: ${teacher.age} лет</p>
        </div>
    `).join("");
}

function assignTeacherGrade() {
    const teacherIndex = document.getElementById("teacherSelect").value;
    const studentId = document.getElementById("teacherStudent").value;
    const gradeValue = document.getElementById("teacherGrade").value;

    if (
        teacherIndex === "" ||
        studentId === "" ||
        !validGrade(gradeValue)
    ) {
        alert("Выберите преподавателя, студента и правильную оценку.");
        return;
    }

    const teacher = teachers[Number(teacherIndex)];
    const student = journal.findStudentById(studentId);

    if (!teacher || !student) return;

    const oldGrade = student.grade;

    const result = teacher.assignGrade(student, Number(gradeValue));

    document.getElementById("teacherResult").innerHTML = `
        <b>${result.success ? "Оценка успешно назначена!" : "Ошибка"}</b><br>
        ${escapeHTML(result.message)}<br>
        Предыдущая оценка: <b>${oldGrade}</b>
    `;

    if (result.success) {
        document.getElementById("teacherGrade").value = "";
        refresh();
    }
}

function showTeacherInfo() {
    const container = document.getElementById("teacherInfo");

    container.innerHTML = teachers.map(teacher => `
        <div style="margin-bottom:12px;">
            <b>${escapeHTML(teacher.showBasicInfo())}</b><br>
            ${escapeHTML(teacher.showInfo())}
        </div>
    `).join("<hr style='border:0;border-top:1px solid #dce2ed;margin:12px 0;'>");
}


/* =====================================
   24. ОТЧЁТЫ
===================================== */

function updateReport() {
    const all = journal.getAllStudents();

    const sum = journal.getTotalGrades();
    const average = journal.getAverageGrade();

    const max = journal.getMaxGrade();
    const min = journal.getMinGrade();

    document.getElementById("reportSum").textContent = sum;
    document.getElementById("reportAverage").textContent = average;
    document.getElementById("maxGrade").textContent = max;
    document.getElementById("minGrade").textContent = min;

    document.getElementById("reportStatistics").innerHTML = `
        Количество студентов: <b>${all.length}</b><br>
        Сумма всех оценок: <b>${sum}</b><br>
        Средний балл: <b>${average}</b><br>
        Максимальная оценка: <b>${max}</b><br>
        Минимальная оценка: <b>${min}</b><br>
        Успевающих студентов: <b>${journal.getPassedStudents().length}</b><br>
        Не сдали: <b>${journal.getFailedStudents().length}</b>
    `;
}

function generateReport() {
    const all = journal.getAllStudents();

    const container = document.getElementById("messagesResult");

    if (all.length === 0) {
        container.textContent = "В журнале пока нет студентов.";
        return;
    }

    container.innerHTML = `
        <b>ОТЧЁТ ОБ УСПЕВАЕМОСТИ</b><br><br>

        ${all.map((student, index) => `
            ${index + 1}. <b>${escapeHTML(student.name)}</b><br>
            Группа: ${escapeHTML(student.group)}<br>
            Оценка: ${student.grade}<br>
            Результат: ${getStatus(student.grade)}<br>
            Уровень: ${student.getPerformanceLevel()}<br><br>
        `).join("")}

        <hr style="border:0;border-top:1px solid #dce2ed;margin:12px 0;">

        Всего студентов: <b>${all.length}</b><br>
        Средний балл: <b>${journal.getAverageGrade()}</b>
    `;
}


/* =====================================
   25. РАБОТА С МАССИВОМ
===================================== */

function showFirstThree() {
    const result = journal.getAllStudents().slice(0, 3);

    document.getElementById("sliceResult").innerHTML =
        result.length
            ? result.map((student, index) =>
                `${index + 1}. ${escapeHTML(student.name)} — ${student.grade} баллов`
            ).join("<br>")
            : "Список пуст.";
}

function showLastThree() {
    const result = journal.getAllStudents().slice(-3).reverse();

    document.getElementById("sliceResult").innerHTML =
        result.length
            ? result.map((student, index) =>
                `${index + 1}. ${escapeHTML(student.name)} — ${student.grade} баллов`
            ).join("<br>")
            : "Список пуст.";
}


/* =====================================
   26. ОБНОВЛЕНИЕ ВСЕГО ИНТЕРФЕЙСА
===================================== */

function refresh() {
    renderStudents();
    renderDashboard();
    updateStatistics();
    updateSelects();
    renderGradeDistribution();
    renderTeachers();
}


/* =====================================
   27. ЗАПУСК ПРОГРАММЫ
===================================== */

refresh();