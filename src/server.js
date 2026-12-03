const express = require('express');
const notesRouter = require('./routes/notes');

const app = express();
app.use(express.json());

app.use('/api/notes', notesRouter);

// Неизвестный маршрут
app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));

// Ошибки (в т.ч. битый JSON в теле запроса)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
  }
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен: http://localhost:${PORT}`));
