import { open, NitroSQLiteConnection } from 'react-native-nitro-sqlite';

let dbInstance: NitroSQLiteConnection | null = null;

export const initializeDatabase = async (): Promise<NitroSQLiteConnection> => {
const db = open({
  name: 'MyAppDB.sqlite',
});
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS Users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      age INTEGER
    );
  `;

  try {
    await db.executeAsync(createUsersTable);
    console.log("Database initialized");
    return db;
  } catch (error) {
    throw new Error("DB Init Failed: " + error);
  }
};

// 🔥 Singleton (Prevents multiple DB connections)
export const getDB = async () => {
  if (!dbInstance) {
    dbInstance = await initializeDatabase();
  }
  return dbInstance;
};