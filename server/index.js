const express = require('express');
const cors = require('cors');

const app = express();

// Разрешаем запросы с фронтенда
app.use(cors());

// Чтобы сервер понимал JSON
app.use(express.json());

// Маршрут для регистрации
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Регистрация:', name, email, password);
  res.json({ success: true, message: 'Регистрация успешна!' });
});

// Маршрут для авторизации
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Вход:', email, password);
  res.json({ success: true, message: 'Вход выполнен!' });
});

// Запуск сервера
app.listen(5000, () => {
  console.log('Сервер запущен на http://localhost:5000');
});
