// Подключение к SQLite и создание таблицы notes
const path = require('path');
const Database = require('better-sqlite3');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'notes.db');
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    body  TEXT,
    tags  TEXT NOT NULL DEFAULT '[]'   -- JSON-массив строк, например ["js","web"]
  )
`);

module.exports = db;
