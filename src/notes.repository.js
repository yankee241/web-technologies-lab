// CRUD-функции для работы с таблицей notes
const db = require('./db');

// Строка из БД -> объект для ответа (tags: JSON TEXT -> массив)
function toNote(row) {
  return row && { ...row, tags: JSON.parse(row.tags) };
}

// READ: все заметки; если передан tag — только заметки с этим тегом
function getAllNotes(tag) {
  if (tag) {
    // JSON-поиск: json_each разворачивает массив tags в строки
    const rows = db.prepare(`
      SELECT n.* FROM notes n
      WHERE EXISTS (SELECT 1 FROM json_each(n.tags) WHERE json_each.value = ?)
      ORDER BY n.id
    `).all(tag);
    return rows.map(toNote);
  }
  return db.prepare('SELECT * FROM notes ORDER BY id').all().map(toNote);
}

// READ: одна заметка по id (или undefined)
function getNoteById(id) {
  return toNote(db.prepare('SELECT * FROM notes WHERE id = ?').get(id));
}

// CREATE
function createNote({ title, body = null, tags = [] }) {
  const info = db
    .prepare('INSERT INTO notes (title, body, tags) VALUES (?, ?, ?)')
    .run(title, body, JSON.stringify(tags));
  return getNoteById(info.lastInsertRowid);
}

// UPDATE: возвращает обновлённую заметку или undefined, если не найдена
function updateNote(id, { title, body = null, tags = [] }) {
  const info = db
    .prepare('UPDATE notes SET title = ?, body = ?, tags = ? WHERE id = ?')
    .run(title, body, JSON.stringify(tags), id);
  return info.changes ? getNoteById(id) : undefined;
}

// DELETE: true, если запись была удалена
function deleteNote(id) {
  return db.prepare('DELETE FROM notes WHERE id = ?').run(id).changes > 0;
}

module.exports = { getAllNotes, getNoteById, createNote, updateNote, deleteNote };
