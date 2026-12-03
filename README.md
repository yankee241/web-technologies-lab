# Лабораторная работа №7. Работа с БД (SQLite) и CRUD-операции

**Вариант 16. «Заметки с тегами»**

REST API на Express + SQLite (`better-sqlite3`).

## Структура

```
src/
  db.js                — подключение к SQLite, создание таблицы notes
  notes.repository.js  — CRUD-функции (getAllNotes, getNoteById, createNote, updateNote, deleteNote)
  routes/notes.js      — маршруты /api/notes и валидация
  server.js            — запуск Express-сервера
```

## Таблица

```sql
CREATE TABLE notes (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body  TEXT,
  tags  TEXT NOT NULL DEFAULT '[]'   -- JSON-массив строк
);
```

Теги хранятся как JSON TEXT. При вставке и обновлении массив тегов парсится и проверяется:
это должен быть массив непустых строк (можно передать массив или JSON-строку). Пробелы по краям
и повторы убираются.

Поиск по тегу (`?tag=js`) выполняется через JSON-функцию SQLite `json_each`, поэтому
тег должен совпасть целиком: `?tag=j` не найдёт заметку с тегом `js`.

## Запуск

```bash
npm install
npm start          # http://localhost:3000
```

Файл БД `notes.db` создаётся автоматически при первом запуске.

## Маршруты

| Метод  | URL                  | Описание                         | Коды            |
|--------|----------------------|----------------------------------|-----------------|
| GET    | `/api/notes`         | все заметки                      | 200             |
| GET    | `/api/notes?tag=js`  | заметки с тегом `js`             | 200             |
| GET    | `/api/notes/:id`     | одна заметка                     | 200, 404        |
| POST   | `/api/notes`         | создать заметку                  | 201, 400        |
| PUT    | `/api/notes/:id`     | обновить заметку                 | 200, 400, 404   |
| DELETE | `/api/notes/:id`     | удалить заметку                  | 204, 404        |

Ошибки: пустой `title` → **400**; некорректные теги → **400**; заметка не найдена → **404**.

## Примеры запросов

```bash
# создать
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Изучить Express","body":"роутинг","tags":["js","web"]}'

# все заметки / поиск по тегу
curl http://localhost:3000/api/notes
curl "http://localhost:3000/api/notes?tag=js"

# одна заметка
curl http://localhost:3000/api/notes/1

# обновить
curl -X PUT http://localhost:3000/api/notes/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Express + SQLite","body":"CRUD","tags":["js","db"]}'

# удалить
curl -X DELETE http://localhost:3000/api/notes/1

# ошибка: пустой title → 400
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" -d '{"title":""}'
```
