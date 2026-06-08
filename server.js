const express = require("express");
const app = express();

// Middleware для обробки JSON-даних у тілі запиту
app.use(express.json());

// Тимчасова база даних у пам'яті
let students = [];

// Завдання 2: Базовий маршрут
app.get("/", (req, res) => {
    res.send("Hello from Node.js server");
});

// Завдання 3: Отримання списку студентів
app.get("/students", (req, res) => {
    res.json(students);
});

// Завдання 4: Додавання нового студента
app.post("/students", (req, res) => {
    const { id, name, group } = req.body; // Поля: id, name, group
    const newStudent = { id, name, group };
    students.push(newStudent);
    res.status(201).json({ message: "Студента додано", student: newStudent });
});

// Завдання 5: Оновлення даних студента
app.put("/students/:id", (req, res) => {
    const studentId = req.params.id;
    const { name, group } = req.body;
    
    let student = students.find(s => s.id === studentId);
    if (student) {
        if (name) student.name = name;
        if (group) student.group = group;
        res.json({ message: "Дані оновлено", student });
    } else {
        res.status(404).json({ message: "Студента не знайдено" });
    }
});

// Завдання 5: Видалення студента
app.delete("/students/:id", (req, res) => {
    const studentId = req.params.id;
    const initialLength = students.length;
    students = students.filter(s => s.id !== studentId);
    
    if (students.length < initialLength) {
        res.json({ message: "Студента видалено" });
    } else {
        res.status(404).json({ message: "Студента не знайдено" });
    }
});

// Запуск сервера
app.listen(3000, () => {
    console.log("Server started on port 3000");
});