// Express-маршруты /api/notes
const express = require('express');
const repo = require('../notes.repository');

const router = express.Router();

// Валидация тела запроса. Возвращает { error } или { data }
function validateNote(payload) {
  const { title, body, tags } = payload || {};

  if (typeof title !== 'string' || title.trim() === '') {
    return { error: 'title не должен быть пустым' };
  }
  if (body !== undefined && body !== null && typeof body !== 'string') {
    return { error: 'body должен быть строкой' };
  }

  // tags: массив строк или JSON-строка с массивом — парсим и проверяем
  let parsedTags = tags ?? [];
  if (typeof parsedTags === 'string') {
    try {
      parsedTags = JSON.parse(parsedTags);
    } catch {
      return { error: 'tags должен быть корректным JSON-массивом' };
    }
  }
  if (!Array.isArray(parsedTags)) {
    return { error: 'tags должен быть массивом строк' };
  }
  if (!parsedTags.every((t) => typeof t === 'string' && t.trim() !== '')) {
    return { error: 'каждый тег должен быть непустой строкой' };
  }
  // убираем пробелы и дубликаты
  parsedTags = [...new Set(parsedTags.map((t) => t.trim()))];

  return { data: { title: title.trim(), body: body ?? null, tags: parsedTags } };
}

// Проверка id из URL
function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'id должен быть положительным целым числом' });
    return null;
  }
  return id;
}

// GET /api/notes?tag=js
router.get('/', (req, res) => {
  res.json(repo.getAllNotes(req.query.tag));
});

// GET /api/notes/:id
router.get('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const note = repo.getNoteById(id);
  if (!note) return res.status(404).json({ error: 'Заметка не найдена' });
  res.json(note);
});

// POST /api/notes
router.post('/', (req, res) => {
  const { error, data } = validateNote(req.body);
  if (error) return res.status(400).json({ error });
  res.status(201).json(repo.createNote(data));
});

// PUT /api/notes/:id
router.put('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const { error, data } = validateNote(req.body);
  if (error) return res.status(400).json({ error });
  const note = repo.updateNote(id, data);
  if (!note) return res.status(404).json({ error: 'Заметка не найдена' });
  res.json(note);
});

// DELETE /api/notes/:id
router.delete('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  if (!repo.deleteNote(id)) return res.status(404).json({ error: 'Заметка не найдена' });
  res.status(204).end();
});

module.exports = router;
