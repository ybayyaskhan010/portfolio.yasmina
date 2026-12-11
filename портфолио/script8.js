"use strict";

/* КЛАССЫ И ОБЪЕКТЫ */

class Person {
  constructor(name, age) {
    this.name = normalizeName(name);
    this.age = Number(age);
  }

  showBasicInfo() {
    return `${this.name}, ${this.age} лет`;
  }
}

class Student extends Person {
  constructor(name, age, group, grade, email = "", id = null) {
    super(name, age);
    this.id = id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
    this.group = String(group || "").trim();
    this.grade = Number(grade);
    this.email = String(email || "").trim().toLowerCase();
  }

  showInfo() {
    return `${this.name} | ${this.group} | ${this.grade} баллов`;
  }

  isPassed() {
    return this.grade >= 50;
  }

  getPerformanceLevel() {
    if (this.grade >= 90) return "Отлично";
    if (this.grade >= 75) return "Хорошо";
    if (this.grade >= 50) return "Удовлетворительно";
    return "Не сдал";
  }

  updateGrade(newGrade) {
    const grade = Number(newGrade);

    if (!Number.isInteger(grade) || grade < 0 || grade > 100) {
      return false;
    }

    this.grade = grade;
    return true;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      age: this.age,
      group: this.group,
      grade: this.grade,
      email: this.email
    };
  }
}

class Teacher extends Person {
  constructor(name, age, subject, experience) {
    super(name, age);
    this.subject = subject;
    this.experience = experience;
  }

  showInfo() {
    return `${this.showBasicInfo()} · ${this.subject} · стаж ${this.experience} лет`;
  }

  assignGrade(student, grade) {
    return student.updateGrade(grade);
  }
}

class Journal {
  constructor(students = []) {
    this.students = students;
  }

  addStudent(student) {
    if (!(student instanceof Student)) return false;

    this.students.push(student);
    return true;
  }

  removeStudent(name) {
    const target = String(name).trim().toLowerCase();

    const index = this.students.findIndex(
      s => s.name.toLowerCase() === target
    );

    if (index === -1) return false;

    this.students.splice(index, 1);
    return true;
  }

  removeStudentById(id) {
    const index = this.students.findIndex(s => s.id === id);

    if (index === -1) return false;

    this.students.splice(index, 1);
    return true;
  }

  findStudent(name) {
    const target = String(name).trim().toLowerCase();

    return this.students.find(
      s => s.name.toLowerCase().includes(target)
    );
  }

  getAverageGrade() {
    if (!this.students.length) return 0;

    return this.students.reduce(
      (sum, s) => sum + s.grade, 0
    ) / this.students.length;
  }

  getFailedStudents() {
    return this.students.filter(s => !s.isPassed());
  }

  getAllStudents() {
    return this.students;
  }
}


/* ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ */

function normalizeName(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("ru")
    .split(" ")
    .map(word =>
      word
        ? word[0].toLocaleUpperCase("ru") + word.slice(1)
        : ""
    )
    .join(" ");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function validEmail(email) {
  return !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function statusClass(student) {
  return student.isPassed() ? "status-pass" : "status-fail";
}

function statusText(student) {
  return student.isPassed() ? "Сдал" : "Пересдача";
}

function round(value) {
  return Math.round(value * 10) / 10;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(`${dateString}T00:00:00`);

  return Math.ceil((target - today) / 86400000);
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}


/* НАЧАЛЬНЫЕ ДАННЫЕ */

const initialStudents = [
  new Student("Александр Иванов", 18, "ИС-31", 85, "ivanov@mail.com"),
  new Student("Мария Петрова", 19, "ИС-31", 94, "petrova@mail.com"),
  new Student("Данияр Садыков", 18, "ИС-32", 72, "sadykov@mail.com"),
  new Student("Алина Смирнова", 20, "ИС-32", 48, "smirnova@mail.com"),
  new Student("Тимур Ахметов", 19, "ИС-31", 63, "akhmetov@mail.com"),
  new Student("София Ким", 18, "ИС-33", 91, "kim@mail.com"),
  new Student("Арман Нурланов", 19, "ИС-33", 42, "nurlanov@mail.com"),
  new Student("Елизавета Волкова", 18, "ИС-32", 78, "volkova@mail.com"),
  new Student("Мирас Ермеков", 20, "ИС-31", 56, "ermekov@mail.com"),
  new Student("Полина Орлова", 19, "ИС-33", 88, "orlova@mail.com")
];

const teachers = [
  new Teacher("Елена Викторовна", 42, "JavaScript", 16),
  new Teacher("Андрей Сергеевич", 38, "Веб-разработка", 12)
];

function futureDate(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const demoTasks = [
  {
    id: "t1",
    title: "Практическая работа № 1",
    date: futureDate(2)
  },
  {
    id: "t2",
    title: "Лабораторная работа № 4",
    date: futureDate(5)
  },
  {
    id: "t3",
    title: "Итоговый проект",
    date: futureDate(-2)
  }
];

function studentFromJSON(data) {
  return new Student(
    data.name,
    data.age,
    data.group,
    data.grade,
    data.email,
    data.id
  );
}


/* ПЕРЕМЕННЫЕ */

let journal;
let tasks = demoTasks.slice();

let apiUsers = [];
let apiPosts = [];
let apiTodos = [];

let fetchedUsers = [];
let fetchController = null;

let sessionSeconds = 0;
let countdownSeconds = 300;

let countdownTimer = null;
let sessionTimer = null;

let lastReport = "";


/* СОХРАНЕНИЕ И ВОССТАНОВЛЕНИЕ */

function loadSavedData() {
  try {
    const saved = localStorage.getItem("studentJournalData");

    if (saved) {
      const parsed = JSON.parse(saved);

      if (!Array.isArray(parsed.students)) {
        throw new Error("Неверный формат списка студентов");
      }

      journal = new Journal(
        parsed.students.map(studentFromJSON)
      );

      if (Array.isArray(parsed.tasks)) {
        tasks = parsed.tasks;
      }
    } else {
      journal = new Journal(initialStudents);
    }

  } catch (error) {
    journal = new Journal(initialStudents);

    showToast(
      "Не удалось прочитать сохранённые данные. Загружен пример."
    );

    console.error("Ошибка восстановления JSON:", error);
  }
}

function saveData() {
  const data = {
    students: journal.getAllStudents().map(s => s.toJSON()),
    tasks
  };

  try {
    localStorage.setItem(
      "studentJournalData",
      JSON.stringify(data)
    );

    document.getElementById("saveState").textContent =
      "Данные сохранены";

    document.getElementById("storageCount").textContent =
      `${journal.students.length} студентов`;

    document.getElementById("jsonPreview").textContent =
      JSON.stringify(data, null, 2);

  } catch (error) {
    document.getElementById("saveState").textContent =
      "Ошибка сохранения";

    console.error(error);
  }
}


/* ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ */

const pageTitles = {
  dashboard: "Главная",
  students: "Студенты",
  boards: "Разделение по успеваемости",
  analytics: "Аналитика и сроки",
  "text-tools": "Обработка текста",
  teachers: "Преподаватели",
  api: "Работа с API",
  storage: "Сохранение данных",
  browser: "Панель браузера",
  debug: "Отладка и отчёт"
};

function openPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle(
      "active",
      page.id === `page-${pageId}`
    );
  });

  document.querySelectorAll(".nav-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageId
    );
  });

  document.getElementById("pageTitle").textContent =
    pageTitles[pageId] || "Электронный журнал";

  if (pageId === "storage") saveData();

  if (pageId === "browser") updateBrowserInfo();
}

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.go);
  });
});


/* ОТОБРАЖЕНИЕ СТУДЕНТОВ */

function renderStudents() {
  const query = document
    .getElementById("studentSearch")
    .value
    .trim()
    .toLocaleLowerCase("ru");

  const filter = document.getElementById("gradeFilter").value;
  const sort = document.getElementById("sortStudents").value;

  let list = journal.getAllStudents().slice();

  if (query) {
    list = list.filter(s =>
      `${s.name} ${s.group} ${s.email}`
        .toLocaleLowerCase("ru")
        .includes(query)
    );
  }

  if (filter === "passed") {
    list = list.filter(s => s.isPassed());
  }

  if (filter === "failed") {
    list = list.filter(s => !s.isPassed());
  }

  if (sort === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  }

  if (sort === "gradeHigh") {
    list.sort((a, b) => b.grade - a.grade);
  }

  if (sort === "gradeLow") {
    list.sort((a, b) => a.grade - b.grade);
  }

  if (sort === "group") {
    list.sort((a, b) => a.group.localeCompare(b.group, "ru"));
  }

  const tbody = document.getElementById("studentsTable");

  tbody.innerHTML = list.map(s => `
    <tr>
      <td>
        <div class="student-cell">${escapeHTML(s.name)}</div>
        <div class="student-sub">${s.age} лет</div>
      </td>

      <td>${escapeHTML(s.group)}</td>

      <td>${escapeHTML(s.email || "Не указана")}</td>

      <td>
        <span class="grade-chip">${s.grade}/100</span>
      </td>

      <td>
        <span class="status-chip ${statusClass(s)}">
          ${statusText(s)}
        </span>
      </td>

      <td>
        <div class="table-actions">
          <button class="small-button"
            data-action="edit"
            data-id="${escapeHTML(s.id)}">
            Изменить
          </button>

          <button class="small-button"
            data-action="duplicate"
            data-id="${escapeHTML(s.id)}">
            Копия
          </button>

          <button class="small-button delete"
            data-action="delete"
            data-id="${escapeHTML(s.id)}">
            Удалить
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  document.getElementById("emptyStudents").hidden =
    list.length !== 0;

  document.getElementById("studentCount").textContent =
    `${list.length} записей`;
}

function renderSelectors() {
  const options = journal.students.map(s => `
    <option value="${escapeHTML(s.id)}">
      ${escapeHTML(s.name)}
    </option>
  `).join("");

  ["gradeStudent", "teacherStudentSelect"].forEach(id => {
    document.getElementById(id).innerHTML =
      options || `<option value="">Нет студентов</option>`;
  });
}


/* ГЛАВНАЯ СТРАНИЦА */

function renderDashboard() {
  const students = journal.getAllStudents();

  const passed = students.filter(s => s.isPassed()).length;
  const average = round(journal.getAverageGrade());

  document.getElementById("statTotal").textContent =
    students.length;

  document.getElementById("statPassed").textContent =
    passed;

  document.getElementById("statFailed").textContent =
    students.length - passed;

  document.getElementById("statAverage").textContent =
    average;

  document.getElementById("welcomeAverage").textContent =
    average;

  document.getElementById("recentStudents").innerHTML =
    students.slice(-5).reverse().map(s => `
      <div class="recent-item">
        <div>
          <div class="recent-name">${escapeHTML(s.name)}</div>
          <div class="recent-meta">${escapeHTML(s.group)}</div>
        </div>
        <span class="grade-chip">${s.grade}</span>
      </div>
    `).join("") || `<p class="muted">Записей пока нет.</p>`;

  document.getElementById("dashboardDeadlines").innerHTML =
    tasks
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4)
      .map(taskHTML)
      .join("") || `<p class="muted">Заданий пока нет.</p>`;
}

function taskHTML(task) {
  const days = daysUntil(task.date);

  const label = days < 0
    ? `Просрочено на ${Math.abs(days)} дн.`
    : days === 0
      ? "Сдать сегодня"
      : `Осталось ${days} дн.`;

  const cls = days < 0
    ? "status-late"
    : days <= 2
      ? "status-soon"
      : "status-pass";

  return `
    <div class="deadline-item">
      <div>
        <div class="recent-name">${escapeHTML(task.title)}</div>
        <div class="recent-meta">
          ${formatDate(new Date(`${task.date}T00:00:00`))}
        </div>
      </div>
      <span class="status-chip ${cls}">${label}</span>
    </div>
  `;
}


/* АНАЛИТИКА И ОТЧЁТЫ */

function renderAnalytics() {
  const students = journal.students;
  const grades = students.map(s => s.grade);

  const max = grades.length ? Math.max(...grades) : 0;
  const min = grades.length ? Math.min(...grades) : 0;

  const passed = students.filter(s => s.isPassed()).length;

  const percent = students.length
    ? Math.round(passed / students.length * 100)
    : 0;

  document.getElementById("analyticsAverage").textContent =
    round(journal.getAverageGrade());

  document.getElementById("maxGrade").textContent = max;
  document.getElementById("minGrade").textContent = min;

  document.getElementById("successPercent").textContent =
    `${percent}%`;

  document.getElementById("tasksList").innerHTML =
    tasks
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(taskHTML)
      .join("") || `<p class="muted">Заданий нет.</p>`;

  const overdue = tasks.filter(t => daysUntil(t.date) < 0);

  const dueSoon = tasks.filter(t =>
    daysUntil(t.date) >= 0 && daysUntil(t.date) <= 2
  );

  lastReport = `
ОТЧЁТ ПО УСПЕВАЕМОСТИ
Дата: ${new Date().toLocaleDateString("ru-RU")}
Всего студентов: ${students.length}
Средний балл: ${round(journal.getAverageGrade())}
Максимальная оценка: ${max}
Минимальная оценка: ${min}
Успешно сдали: ${passed}
Требуется пересдача: ${students.length - passed}
Процент успеваемости: ${percent}%

СРОКИ
Всего заданий: ${tasks.length}
Просрочено: ${overdue.length}
Скоро срок сдачи: ${dueSoon.length}

${tasks.map(t =>
  `${t.title} — ${t.date} — ${
    daysUntil(t.date) < 0
      ? "просрочено"
      : daysUntil(t.date) === 0
        ? "сегодня"
        : `через ${daysUntil(t.date)} дн.`
  }`
).join("\n")}
`;

  document.getElementById("analyticsReport").innerHTML =
    lastReport
      .split("\n")
      .map(line => `<p>${escapeHTML(line)}</p>`)
      .join("");
}


/* ПРЕПОДАВАТЕЛИ */

function renderTeachers() {
  document.getElementById("teachersList").innerHTML =
    teachers.map(t => `
      <div class="teacher-card">
        <strong>${escapeHTML(t.name)}</strong>
        <span>${escapeHTML(t.subject)}</span>
        <p>${t.age} лет · стаж ${t.experience} лет</p>
      </div>
    `).join("");

  document.getElementById("teacherSelect").innerHTML =
    teachers.map((t, i) => `
      <option value="${i}">
        ${escapeHTML(t.name)} — ${escapeHTML(t.subject)}
      </option>
    `).join("");
}


/* КАРТОЧКИ СТУДЕНТОВ */

function renderBoards() {
  const all = journal.students;

  const passed = all.filter(s => s.grade >= 50);
  const failed = all.filter(s => s.grade < 50);

  const card = s => `
    <article class="board-card"
      draggable="true"
      data-student-id="${escapeHTML(s.id)}">

      <strong>${escapeHTML(s.name)}</strong>

      <p>${escapeHTML(s.group)} · ${s.age} лет</p>

      <div class="board-card-foot">
        <span class="grade-chip">${s.grade}/100</span>
        <span class="status-chip ${statusClass(s)}">
          ${statusText(s)}
        </span>
      </div>
    </article>
  `;

  document.getElementById("boardAll").innerHTML =
    all.map(card).join("");

  document.getElementById("boardPassed").innerHTML =
    passed.map(card).join("");

  document.getElementById("boardFailed").innerHTML =
    failed.map(card).join("");

  document.getElementById("boardAllCount").textContent =
    all.length;

  document.getElementById("boardPassedCount").textContent =
    passed.length;

  document.getElementById("boardFailedCount").textContent =
    failed.length;

  document.querySelectorAll(".board-card").forEach(el => {
    el.addEventListener("dragstart", event => {
      event.dataTransfer.setData(
        "text/plain",
        el.dataset.studentId
      );

      event.dataTransfer.effectAllowed = "move";
    });
  });

  document.querySelectorAll(".board-list").forEach(zone => {
    zone.addEventListener("dragover", event => {
      event.preventDefault();
      zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", () => {
      zone.classList.remove("drag-over");
    });

    zone.addEventListener("drop", event => {
      event.preventDefault();
      zone.classList.remove("drag-over");

      const id = event.dataTransfer.getData("text/plain");

      const cardElement = document.querySelector(
        `.board-card[data-student-id="${CSS.escape(id)}"]`
      );

      if (cardElement) {
        zone.appendChild(cardElement);
      }

      showToast(
        "Карточка перемещена. При изменении оценки она вернётся в соответствующую колонку."
      );
    });
  });
}


/* ОБНОВЛЕНИЕ ИНТЕРФЕЙСА */

function refreshUI() {
  renderStudents();
  renderSelectors();
  renderDashboard();
  renderAnalytics();
  renderTeachers();
  renderBoards();
  saveData();
}


/* ДОБАВЛЕНИЕ И ИЗМЕНЕНИЕ СТУДЕНТА */

document.getElementById("studentForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const id = document.getElementById("editStudentId").value;

    const name = normalizeName(
      document.getElementById("studentName").value
    );

    const age = Number(
      document.getElementById("studentAge").value
    );

    const group = document
      .getElementById("studentGroup")
      .value
      .trim()
      .replace(/\s+/g, " ");

    const email = document
      .getElementById("studentEmail")
      .value
      .trim()
      .toLowerCase();

    const grade = Number(
      document.getElementById("studentGrade").value
    );

    if (
      !name ||
      !group ||
      !Number.isInteger(age) ||
      age < 15 ||
      age > 100 ||
      !Number.isInteger(grade) ||
      grade < 0 ||
      grade > 100 ||
      !validEmail(email)
    ) {
      showToast(
        "Проверьте имя, возраст, группу, оценку и электронную почту."
      );
      return;
    }

    if (id) {
      const student = journal.students.find(s => s.id === id);

      if (!student) return;

      student.name = name;
      student.age = age;
      student.group = group;
      student.email = email;
      student.updateGrade(grade);

      showToast("Данные студента обновлены.");

    } else {
      journal.addStudent(
        new Student(name, age, group, grade, email)
      );

      showToast("Студент добавлен.");
    }

    event.target.reset();

    document.getElementById("studentAge").value = 18;
    document.getElementById("studentGrade").value = 75;

    document.getElementById("editStudentId").value = "";

    document.getElementById("studentFormTitle").textContent =
      "Добавить студента";

    document.getElementById("studentSubmit").textContent =
      "Добавить студента";

    document.getElementById("cancelEdit").hidden = true;

    refreshUI();
  }
);


/* ОТМЕНА РЕДАКТИРОВАНИЯ */

document.getElementById("cancelEdit").addEventListener(
  "click",
  () => {
    document.getElementById("studentForm").reset();

    document.getElementById("editStudentId").value = "";

    document.getElementById("studentFormTitle").textContent =
      "Добавить студента";

    document.getElementById("studentSubmit").textContent =
      "Добавить студента";

    document.getElementById("cancelEdit").hidden = true;
  }
);


/* КНОПКИ В ТАБЛИЦЕ */

document.getElementById("studentsTable").addEventListener(
  "click",
  event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const student = journal.students.find(
      s => s.id === button.dataset.id
    );

    if (!student) return;

    if (button.dataset.action === "edit") {
      document.getElementById("editStudentId").value =
        student.id;

      document.getElementById("studentName").value =
        student.name;

      document.getElementById("studentAge").value =
        student.age;

      document.getElementById("studentGroup").value =
        student.group;

      document.getElementById("studentEmail").value =
        student.email;

      document.getElementById("studentGrade").value =
        student.grade;

      document.getElementById("studentFormTitle").textContent =
        "Изменить данные студента";

      document.getElementById("studentSubmit").textContent =
        "Сохранить изменения";

      document.getElementById("cancelEdit").hidden = false;

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }

    if (button.dataset.action === "delete") {
      if (!confirm(`Удалить студента ${student.name}?`)) {
        return;
      }

      journal.removeStudentById(student.id);

      refreshUI();

      showToast("Студент удалён.");
    }

    if (button.dataset.action === "duplicate") {
      journal.addStudent(
        new Student(
          `${student.name} (копия)`,
          student.age,
          student.group,
          student.grade,
          student.email
        )
      );

      refreshUI();

      showToast("Копия студента создана.");
    }
  }
);


/* ПОИСК, ФИЛЬТР И СОРТИРОВКА */

["studentSearch", "gradeFilter", "sortStudents"].forEach(id => {
  document.getElementById(id).addEventListener(
    id === "studentSearch" ? "input" : "change",
    renderStudents
  );
});


/* ИЗМЕНЕНИЕ ОЦЕНКИ ОДНОМУ СТУДЕНТУ */

document.getElementById("gradeForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const student = journal.students.find(
      s => s.id === document.getElementById("gradeStudent").value
    );

    const grade = Number(
      document.getElementById("newGrade").value
    );

    if (!student || !student.updateGrade(grade)) {
      showToast("Оценка должна быть целым числом от 0 до 100.");
      return;
    }

    document.getElementById("gradeMessage").textContent =
      `Оценка студента ${student.name} изменена на ${grade}.`;

    refreshUI();
  }
);


/* ИЗМЕНЕНИЕ ОЦЕНКИ ВСЕМ СТУДЕНТАМ */

document.getElementById("gradeAllButton").addEventListener(
  "click",
  () => {
    const grade = Number(
      document.getElementById("newGrade").value
    );

    if (!Number.isInteger(grade) || grade < 0 || grade > 100) {
      showToast("Введите оценку от 0 до 100.");
      return;
    }

    journal.students.forEach(s => s.updateGrade(grade));

    document.getElementById("gradeMessage").textContent =
      `Всем студентам назначена оценка ${grade}.`;

    refreshUI();
  }
);


/* НАЗНАЧЕНИЕ ОЦЕНКИ ПРЕПОДАВАТЕЛЕМ */

document.getElementById("teacherGradeForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const teacher = teachers[
      Number(document.getElementById("teacherSelect").value)
    ];

    const student = journal.students.find(
      s => s.id === document.getElementById("teacherStudentSelect").value
    );

    const grade = Number(
      document.getElementById("teacherGrade").value
    );

    const success =
      teacher && student && teacher.assignGrade(student, grade);

    document.getElementById("teacherMessage").textContent =
      success
        ? `${teacher.name} назначил(а) ${student.name} оценку ${grade}.`
        : "Не удалось назначить оценку. Проверьте введённое значение.";

    refreshUI();
  }
);


/* УЧЕБНЫЕ ЗАДАНИЯ И ДАТЫ */

document.getElementById("generateTask").addEventListener(
  "click",
  () => {
    const names = [
      "Практическая работа",
      "Лабораторная работа",
      "Самостоятельная работа",
      "Подготовка проекта"
    ];

    const number = Math.floor(Math.random() * 10) + 1;

    document.getElementById("taskName").value =
      `${names[Math.floor(Math.random() * names.length)]} № ${number}`;

    document.getElementById("taskDate").value =
      futureDate(Math.floor(Math.random() * 10) + 1);

    showToast("Случайное задание создано.");
  }
);

document.getElementById("taskForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const title = document.getElementById("taskName").value.trim();
    const date = document.getElementById("taskDate").value;

    if (!title || !date) return;

    tasks.push({
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now()),
      title,
      date
    });

    event.target.reset();

    refreshUI();

    showToast("Срок задания добавлен.");
  }
);

document.getElementById("makeReport").addEventListener(
  "click",
  () => {
    renderAnalytics();
    showToast("Отчёт обновлён.");
  }
);

document.getElementById("downloadReport").addEventListener(
  "click",
  () => {
    downloadFile(
      "отчёт-по-успеваемости.txt",
      lastReport,
      "text/plain;charset=utf-8"
    );
  }
);


/* ОБРАБОТКА СТРОК */

document.querySelectorAll("[data-text-action]").forEach(button => {
  button.addEventListener("click", () => {
    const value = document.getElementById("textInput").value;

    let result = value;

    switch (button.dataset.textAction) {
      case "trim":
        result = value.trim().replace(/\s+/g, " ");
        break;

      case "name":
        result = normalizeName(value);
        break;

      case "upper":
        result = value.toLocaleUpperCase("ru");
        break;

      case "lower":
        result = value.toLocaleLowerCase("ru");
        break;

      case "split":
        result = JSON.stringify(
          value.trim().split(/\s+/).filter(Boolean),
          null,
          2
        );
        break;

      case "replace":
        result = value.trim().replace(/\s+/g, "-");
        break;
    }

    document.getElementById("textResult").textContent =
      result || "Пустая строка.";

    const clean = value.trim();

    document.getElementById("stringChecks").textContent =
      `Начинается с «${clean.slice(0, Math.min(5, clean.length))}»: ${clean.startsWith(clean.slice(0, Math.min(5, clean.length)))}. Оканчивается на «${clean.slice(-Math.min(5, clean.length))}»: ${clean.endsWith(clean.slice(-Math.min(5, clean.length)))}. Содержит «иван» без учёта регистра: ${clean.toLocaleLowerCase("ru").includes("иван")}.`;
  });
});


/* ПРОВЕРКА ПОЧТЫ */

document.getElementById("checkEmail").addEventListener(
  "click",
  () => {
    const email = document.getElementById("emailTest").value.trim();

    document.getElementById("emailCheck").textContent =
      validEmail(email) && email
        ? "Формат электронной почты выглядит корректным."
        : "Проверьте адрес: пример правильного формата — name@mail.com.";
  }
);


/* ТЕКСТОВЫЕ КАРТОЧКИ */

document.getElementById("buildTextCards").addEventListener(
  "click",
  () => {
    document.getElementById("textCards").innerHTML =
      journal.students.map(s => `
        <article class="text-card">
          <strong>${escapeHTML(s.name)}</strong>
          Возраст: ${s.age}<br>
          Группа: ${escapeHTML(s.group)}<br>
          Оценка: ${s.grade}<br>
          Результат: ${s.getPerformanceLevel()}<br>
          Почта: ${escapeHTML(s.email || "не указана")}
        </article>
      `).join("");
  }
);


/* JSON: ЭКСПОРТ И ИМПОРТ */

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

document.getElementById("saveJson").addEventListener(
  "click",
  () => {
    saveData();

    document.getElementById("storageMessage").textContent =
      "Журнал сохранён в памяти браузера.";

    showToast("Данные сохранены.");
  }
);

document.getElementById("exportJson").addEventListener(
  "click",
  () => {
    const data = {
      students: journal.students.map(s => s.toJSON()),
      tasks
    };

    downloadFile(
      "student-journal.json",
      JSON.stringify(data, null, 2),
      "application/json"
    );
  }
);

document.getElementById("importJson").addEventListener(
  "change",
  async event => {
    const file = event.target.files[0];

    if (!file) return;

    try {
      const parsed = JSON.parse(await file.text());

      if (!parsed || !Array.isArray(parsed.students)) {
        throw new Error("В JSON отсутствует массив students.");
      }

      const imported = parsed.students.map(s => {
        const grade = Number(s.grade);
        const age = Number(s.age);

        if (
          !s.name ||
          !s.group ||
          !Number.isInteger(grade) ||
          grade < 0 ||
          grade > 100 ||
          !Number.isInteger(age)
        ) {
          throw new Error(
            "В файле есть некорректная запись студента."
          );
        }

        return studentFromJSON(s);
      });

      journal = new Journal(imported);

      if (Array.isArray(parsed.tasks)) {
        tasks = parsed.tasks;
      }

      refreshUI();

      document.getElementById("storageMessage").textContent =
        "Данные успешно импортированы.";

      showToast("Импорт завершён.");

    } catch (error) {
      document.getElementById("storageMessage").textContent =
        `Ошибка импорта: ${error.message}`;

      showToast("Не удалось импортировать файл.");
    }

    event.target.value = "";
  }
);

document.getElementById("restoreDemo").addEventListener(
  "click",
  () => {
    if (!confirm("Заменить текущий список демонстрационными данными?")) {
      return;
    }

    journal = new Journal(
      initialStudents.map(s => studentFromJSON(s.toJSON()))
    );

    tasks = demoTasks.slice();

    refreshUI();

    showToast("Демонстрационные данные восстановлены.");
  }
);


/* BOM: ИНФОРМАЦИЯ О БРАУЗЕРЕ */

function updateBrowserInfo() {
  document.getElementById("windowSize").textContent =
    `${window.innerWidth} × ${window.innerHeight}`;

  document.getElementById("screenSize").textContent =
    `${screen.width} × ${screen.height}`;

  document.getElementById("pageUrl").textContent =
    location.href;

  document.getElementById("browserName").textContent =
    navigator.userAgent;

  document.getElementById("browserLanguage").textContent =
    navigator.language;

  document.getElementById("browserPlatform").textContent =
    navigator.platform || "Не определена";

  document.getElementById("networkState").textContent =
    navigator.onLine ? "Подключение есть" : "Нет подключения";
}

window.addEventListener("resize", updateBrowserInfo);
window.addEventListener("online", updateBrowserInfo);
window.addEventListener("offline", updateBrowserInfo);

document.getElementById("refreshBrowser").addEventListener(
  "click",
  updateBrowserInfo
);


/* ВРЕМЯ НАХОЖДЕНИЯ НА СТРАНИЦЕ */

sessionTimer = setInterval(() => {
  sessionSeconds++;

  document.getElementById("visitTime").textContent =
    `${String(Math.floor(sessionSeconds / 60)).padStart(2, "0")}:${String(sessionSeconds % 60).padStart(2, "0")}`;
}, 1000);


/* ОБРАТНЫЙ ОТСЧЁТ */

function updateCountdown() {
  document.getElementById("countdown").textContent =
    `${String(Math.floor(countdownSeconds / 60)).padStart(2, "0")}:${String(countdownSeconds % 60).padStart(2, "0")}`;
}

document.getElementById("startCountdown").addEventListener(
  "click",
  () => {
    clearInterval(countdownTimer);

    countdownSeconds = 300;

    updateCountdown();

    countdownTimer = setInterval(() => {
      countdownSeconds--;

      updateCountdown();

      if (countdownSeconds <= 0) {
        clearInterval(countdownTimer);
        alert("Время учебной сессии завершено.");
      }
    }, 1000);
  }
);

document.getElementById("stopCountdown").addEventListener(
  "click",
  () => {
    clearInterval(countdownTimer);
    showToast("Обратный отсчёт остановлен.");
  }
);


/* УВЕДОМЛЕНИЕ С ЗАДЕРЖКОЙ */

document.getElementById("notifyLater").addEventListener(
  "click",
  () => {
    document.getElementById("browserMessage").textContent =
      "Уведомление запланировано на 3 секунды.";

    setTimeout(() => {
      document.getElementById("browserMessage").textContent =
        "Напоминание: проверьте сроки учебных заданий.";

      showToast("Напоминание: проверьте сроки заданий.");
    }, 3000);
  }
);


/* ПЕРЕЗАГРУЗКА С ПОДТВЕРЖДЕНИЕМ */

document.getElementById("safeReload").addEventListener(
  "click",
  () => {
    if (
      confirm(
        "Вы действительно хотите перезагрузить страницу? Несохранённые изменения могут быть потеряны."
      )
    ) {
      location.reload();
    }
  }
);


/* СМЕНА ОФОРМЛЕНИЯ */

document.getElementById("themeButton").addEventListener(
  "click",
  () => {
    document.body.classList.toggle("dark");

    localStorage.setItem(
      "journalTheme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  }
);


/* PROMISE: ЗАГРУЗКА ТРЁХ ИСТОЧНИКОВ */

async function loadPromiseData() {
  const ids = [
    "usersStatus",
    "postsStatus",
    "todosStatus"
  ];

  ids.forEach(id => {
    document.getElementById(id).textContent = "Загрузка...";
  });

  document.getElementById("promiseResults").textContent =
    "Выполняются три параллельных запроса...";

  const urls = [
    "https://jsonplaceholder.typicode.com/users",
    "https://jsonplaceholder.typicode.com/posts",
    "https://jsonplaceholder.typicode.com/todos"
  ];

  const results = await Promise.allSettled(
    urls.map(url =>
      fetch(url).then(response => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        return response.json();
      })
    )
  );

  const statusIds = [
    "usersStatus",
    "postsStatus",
    "todosStatus"
  ];

  const countIds = [
    "usersCount",
    "postsCount",
    "todosCount"
  ];

  const labels = [
    "Пользователи",
    "Публикации",
    "Задачи"
  ];

  results.forEach((result, index) => {
    document.getElementById(statusIds[index]).textContent =
      result.status === "fulfilled" ? "Успешно" : "Ошибка";

    document.getElementById(countIds[index]).textContent =
      result.status === "fulfilled"
        ? `${result.value.length} записей`
        : result.reason.message;

    if (result.status === "fulfilled") {
      if (index === 0) apiUsers = result.value;
      if (index === 1) apiPosts = result.value;
      if (index === 2) apiTodos = result.value;
    }
  });

  document.getElementById("promiseResults").innerHTML =
    results.map((r, i) => `
      <div class="api-row">
        <div>
          <strong>${labels[i]}</strong>
          <p>
            ${
              r.status === "fulfilled"
                ? `Получено записей: ${r.value.length}`
                : escapeHTML(r.reason.message)
            }
          </p>
        </div>

        <span class="${
          r.status === "fulfilled" ? "test-ok" : "test-error"
        }">
          ${r.status === "fulfilled" ? "Успешно" : "Ошибка"}
        </span>
      </div>
    `).join("");
}

document.getElementById("loadPromiseData").addEventListener(
  "click",
  loadPromiseData
);


/* FETCH: ЗАГРУЗКА СТУДЕНТОВ */

document.getElementById("fetchLoad").addEventListener(
  "click",
  async () => {
    if (fetchController) {
      fetchController.abort();
    }

    fetchController = new AbortController();

    const limit = Number(
      document.getElementById("fetchLimit").value
    );

    const start = performance.now();

    const output = document.getElementById("fetchDiagnostic");

    output.textContent = "Выполняется GET-запрос...";

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users?_limit=${limit}`,
        {
          signal: fetchController.signal
        }
      );

      const elapsed = Math.round(performance.now() - start);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      fetchedUsers = await response.json();

      output.textContent =
        `Соединение успешно · HTTP ${response.status} · Время: ${elapsed} мс`;

      document.getElementById("fetchStudents").innerHTML =
        fetchedUsers.map(user => `
          <div class="api-row">
            <div>
              <strong>${escapeHTML(user.name)}</strong>
              <p>
                ${escapeHTML(user.email)} ·
                ${escapeHTML(user.company.name)}
              </p>
            </div>

            <button class="small-button" data-user-id="${user.id}">
              Подробнее
            </button>
          </div>
        `).join("");

    } catch (error) {
      output.textContent =
        error.name === "AbortError"
          ? "Запрос отменён пользователем."
          : `Ошибка запроса: ${error.message}`;

    } finally {
      fetchController = null;
    }
  }
);


/* ОТМЕНА FETCH */

document.getElementById("fetchCancel").addEventListener(
  "click",
  () => {
    if (fetchController) {
      fetchController.abort();
    } else {
      document.getElementById("fetchDiagnostic").textContent =
        "Сейчас нет активного запроса.";
    }
  }
);


/* ПОДРОБНАЯ ИНФОРМАЦИЯ О ПОЛЬЗОВАТЕЛЕ */

document.getElementById("fetchStudents").addEventListener(
  "click",
  event => {
    const button = event.target.closest("[data-user-id]");

    if (!button) return;

    const user = fetchedUsers.find(
      u => u.id === Number(button.dataset.userId)
    );

    if (!user) return;

    alert(
      `Студент: ${user.name}\n` +
      `Почта: ${user.email}\n` +
      `Телефон: ${user.phone}\n` +
      `Сайт: ${user.website}\n` +
      `Компания: ${user.company.name}`
    );
  }
);


/* FETCH: POST, PUT, DELETE */

async function fetchMutation(method, url, body) {
  const start = performance.now();

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: body ? JSON.stringify(body) : undefined
    });

    const result =
      method === "DELETE" ? null : await response.json();

    document.getElementById("fetchDiagnostic").textContent =
      `${method} · HTTP ${response.status} · Время: ${Math.round(performance.now() - start)} мс · JSONPlaceholder имитирует изменение`;

    return {
      ok: response.ok,
      data: result
    };

  } catch (error) {
    document.getElementById("fetchDiagnostic").textContent =
      `Ошибка ${method}: ${error.message}`;

    return {
      ok: false
    };
  }
}


/* POST */

document.getElementById("fetchPost").addEventListener(
  "click",
  async () => {
    const result = await fetchMutation(
      "POST",
      "https://jsonplaceholder.typicode.com/users",
      {
        name: "Новый студент",
        email: "newstudent@mail.com"
      }
    );

    if (result.ok) {
      fetchedUsers.unshift({
        ...result.data,
        id: result.data.id || 101
      });

      document.getElementById("fetchStudents").innerHTML =
        fetchedUsers.map(u => `
          <div class="api-row">
            <div>
              <strong>${escapeHTML(u.name)}</strong>
              <p>${escapeHTML(u.email || "")}</p>
            </div>

            <button class="small-button" data-user-id="${u.id}">
              Подробнее
            </button>
          </div>
        `).join("");

      showToast("Тестовая запись добавлена локально.");
    }
  }
);


/* PUT */

document.getElementById("fetchPut").addEventListener(
  "click",
  async () => {
    const user = fetchedUsers[0];

    if (!user) {
      showToast("Сначала загрузите пользователей.");
      return;
    }

    const updated = {
      ...user,
      name: `${user.name} (изменён)`
    };

    const result = await fetchMutation(
      "PUT",
      `https://jsonplaceholder.typicode.com/users/${user.id}`,
      updated
    );

    if (result.ok) {
      fetchedUsers[0] = updated;

      document.getElementById("fetchLoad").click();

      showToast("Тестовое изменение выполнено.");
    }
  }
);


/* DELETE */

document.getElementById("fetchDelete").addEventListener(
  "click",
  async () => {
    const user = fetchedUsers[0];

    if (!user) {
      showToast("Сначала загрузите пользователей.");
      return;
    }

    const result = await fetchMutation(
      "DELETE",
      `https://jsonplaceholder.typicode.com/users/${user.id}`
    );

    if (result.ok) {
      fetchedUsers = fetchedUsers.filter(
        u => u.id !== user.id
      );

      document.getElementById("fetchStudents").innerHTML =
        fetchedUsers.map(u => `
          <div class="api-row">
            <div>
              <strong>${escapeHTML(u.name)}</strong>
              <p>${escapeHTML(u.email || "")}</p>
            </div>

            <button class="small-button" data-user-id="${u.id}">
              Подробнее
            </button>
          </div>
        `).join("");

      showToast("Запись удалена из локального списка.");
    }
  }
);


/* XMLHTTPREQUEST */

document.getElementById("xhrLoad").addEventListener(
  "click",
  () => {
    const xhr = new XMLHttpRequest();

    const start = performance.now();

    document.getElementById("xhrDiagnostic").textContent =
      "Выполняется XMLHttpRequest...";

    xhr.open(
      "GET",
      "https://jsonplaceholder.typicode.com/users",
      true
    );

    xhr.onload = () => {
      const elapsed = Math.round(performance.now() - start);

      document.getElementById("xhrDiagnostic").textContent =
        `Состояние: ${
          xhr.status >= 200 && xhr.status < 300
            ? "успешно"
            : "ошибка"
        } · HTTP ${xhr.status} · Время: ${elapsed} мс`;

      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);

          document.getElementById("xhrResults").innerHTML =
            data.slice(0, 8).map(u => `
              <div class="api-row">
                <div>
                  <strong>${escapeHTML(u.name)}</strong>
                  <p>${escapeHTML(u.email)}</p>
                </div>

                <span class="status-chip status-pass">
                  Загружен
                </span>
              </div>
            `).join("");

        } catch (error) {
          document.getElementById("xhrDiagnostic").textContent =
            `Ошибка обработки JSON: ${error.message}`;
        }
      }
    };

    xhr.onerror = () => {
      document.getElementById("xhrDiagnostic").textContent =
        "Ошибка сетевого соединения.";
    };

    xhr.send();
  }
);


/* ОТЛАДКА И ПРОВЕРКА РАБОТЫ */

document.getElementById("runTests").addEventListener(
  "click",
  () => {
    const tests = [];

    const check = (name, fn) => {
      try {
        tests.push({
          name,
          ok: !!fn()
        });
      } catch (e) {
        tests.push({
          name,
          ok: false,
          error: e.message
        });
      }
    };

    check(
      "В журнале хранится массив объектов Student",
      () => journal.students.every(s => s instanceof Student)
    );

    check(
      "Средний балл находится в допустимом диапазоне",
      () =>
        journal.students.length === 0 ||
        (
          journal.getAverageGrade() >= 0 &&
          journal.getAverageGrade() <= 100
        )
    );

    check(
      "Оценка 50 считается успешной",
      () => new Student("Тест", 18, "ТЕСТ", 50).isPassed()
    );

    check(
      "Оценка 49 требует пересдачи",
      () => !new Student("Тест", 18, "ТЕСТ", 49).isPassed()
    );

    check(
      "Некорректная оценка отклоняется",
      () => new Student("Тест", 18, "ТЕСТ", 70).updateGrade(150) === false
    );

    check(
      "Имя очищается от лишних пробелов",
      () => normalizeName("  иВАН   иВАНОВ ") === "Иван Иванов"
    );

    check(
      "Поиск не зависит от регистра",
      () => journal.findStudent(
        journal.students[0]?.name.toUpperCase() || "нет"
      ) !== undefined
    );

    check(
      "JSON можно преобразовать обратно в массив",
      () => Array.isArray(
        JSON.parse(
          JSON.stringify(
            journal.students.map(s => s.toJSON())
          )
        )
      )
    );

    check(
      "Сроки заданий содержат корректные даты",
      () => tasks.every(
        t => !Number.isNaN(
          new Date(`${t.date}T00:00:00`).getTime()
        )
      )
    );

    document.getElementById("testResults").innerHTML =
      tests.map(t => `
        <div class="test-item">
          <span>${escapeHTML(t.name)}</span>

          <span class="${t.ok ? "test-ok" : "test-error"}">
            ${t.ok ? "Пройдено" : "Ошибка"}
          </span>
        </div>
      `).join("");

    const failed = tests.filter(t => !t.ok).length;

    document.getElementById("debugReport").innerHTML = `
      <p>Всего проверок: ${tests.length}</p>
      <p>Успешно: ${tests.length - failed}</p>
      <p>Ошибок: ${failed}</p>
      <p>Проверены классы и объекты, обработка строк, оценки, поиск, JSON и даты.</p>
      <p>Добавлена проверка пользовательского ввода, обработка ошибок импорта и сетевых запросов.</p>
      <p>При работе с API отображаются HTTP-статус и длительность запроса.</p>
    `;
  }
);


/* СКАЧИВАНИЕ ОТЧЁТА ОБ ОТЛАДКЕ */

document.getElementById("downloadDebugReport").addEventListener(
  "click",
  () => {
    const text =
      document.getElementById("debugReport").innerText ||
      "Отчёт ещё не сформирован. Сначала запустите проверку.";

    downloadFile(
      "отчёт-отладки.txt",
      text,
      "text/plain;charset=utf-8"
    );
  }
);


/* ЗАПУСК ПРОГРАММЫ */

function init() {
  loadSavedData();

  if (localStorage.getItem("journalTheme") === "dark") {
    document.body.classList.add("dark");
  }

  document.getElementById("currentDate").textContent =
    formatDate(new Date());

  document.getElementById("taskDate").min =
    futureDate(0);

  refreshUI();

  updateBrowserInfo();

  updateCountdown();
}

init();