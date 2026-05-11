import { type SQLiteDatabase } from 'expo-sqlite';

// Task interface
export interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
}

// Initialize the database — called by SQLiteProvider's onInit
export async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending'
    );
  `);
}

// Get all tasks
export async function getTasks(db: SQLiteDatabase): Promise<Task[]> {
  return await db.getAllAsync<Task>('SELECT * FROM tasks ORDER BY id DESC');
}

// Get a single task by ID
export async function getTask(db: SQLiteDatabase, id: number): Promise<Task | null> {
  return await db.getFirstAsync<Task>('SELECT * FROM tasks WHERE id = ?', [id]);
}

// Add a new task
export async function addTask(
  db: SQLiteDatabase,
  title: string,
  description: string,
  status: string
) {
  return await db.runAsync(
    'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
    [title, description, status]
  );
}

// Delete a task by ID
export async function deleteTask(db: SQLiteDatabase, id: number) {
  return await db.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
}
