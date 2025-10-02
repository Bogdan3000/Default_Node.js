const express = require('express');
const path = require('path');
const mainRoutes = require('./routes/main');

const app = express();
const PORT = 3000;

// Настройка статической папки
app.use(express.static(path.join(__dirname, '../static')));

// Роуты
app.use('/', mainRoutes);

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});