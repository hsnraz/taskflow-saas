import express from 'express';
import cors from 'cors';
import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let db: any;

(async () => {
  db = await open({
    filename: './tasks.db',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
})();

// GET all tasks
app.get('/api/tasks', async (req, res) => {
  const tasks = await db.all('SELECT * FROM tasks ORDER BY createdAt DESC');
  res.json(tasks);
});

// POST new task
app.post('/api/tasks', async (req, res) => {
  const { title, description } = req.body;
  const result = await db.run(
    'INSERT INTO tasks (title, description) VALUES (?, ?)',
    title, description
  );
  const newTask = await db.get('SELECT * FROM tasks WHERE id = ?', result.lastID);
  res.status(201).json(newTask);
});

// PUT update task (toggle complete or edit)
app.put('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { completed, title, description } = req.body;
  if (completed !== undefined) {
    await db.run('UPDATE tasks SET completed = ? WHERE id = ?', completed, id);
  } else {
    await db.run('UPDATE tasks SET title = ?, description = ? WHERE id = ?', title, description, id);
  }
  const updated = await db.get('SELECT * FROM tasks WHERE id = ?', id);
  res.json(updated);
});

// DELETE task
app.delete('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  await db.run('DELETE FROM tasks WHERE id = ?', id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});