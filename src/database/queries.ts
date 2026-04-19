import { NitroSQLiteConnection } from 'react-native-nitro-sqlite';
import { User } from './type';

export const insertUser = async (
  db: NitroSQLiteConnection,
  name: string,
  email: string,
  age: number,
) => {
  try {
    await db.executeAsync(
      `INSERT INTO Users (name, email, age) VALUES (?, ?, ?)`,
      [name, email, age],
    );
  } catch (error) {
    throw new Error('Insert failed: ' + error);
  }
};

export const insertMultipleUsers = async (
  db: NitroSQLiteConnection,
  users: Omit<User, 'id'>[], // 👈 important
) => {
  await db.executeAsync('BEGIN TRANSACTION');

  try {
    for (const user of users) {
      await db.executeAsync(
        `INSERT INTO Users (name, email, age) VALUES (?, ?, ?)`,
        [user.name, user.email, user.age],
      );
    }

    await db.executeAsync('COMMIT');
  } catch (error) {
    await db.executeAsync('ROLLBACK');
    throw error;
  }
};

export const getUsers = async (db: NitroSQLiteConnection): Promise<User[]> => {
  try {
    const { results } = await db.executeAsync(`SELECT * FROM Users`);

    return results.map(row => ({
      id: Number(row.id),
      name: String(row.name),
      email: String(row.email),
      age: Number(row.age),
    }));
  } catch (error) {
    throw new Error('Fetch failed: ' + error);
  }
};

export const updateUser = async (
  db: NitroSQLiteConnection,
  id: number,
  name: string,
  email: string,
  age: number,
) => {
  try {
    await db.executeAsync(
      `UPDATE Users SET name=?, email=?, age=? WHERE id=?`,
      [name, email, age, id],
    );
  } catch (error) {
    throw new Error('Update failed: ' + error);
  }
};

export const deleteUser = async (db: NitroSQLiteConnection, id: number) => {
  try {
    await db.executeAsync(`DELETE FROM Users WHERE id=?`, [id]);
  } catch (error) {
    throw new Error('Delete failed: ' + error);
  }
};

export const getUserById = async (
  db: NitroSQLiteConnection,
  id: number,
): Promise<User | null> => {
  try {
    const { results } = await db.executeAsync(
      `SELECT * FROM Users WHERE id=? LIMIT 1`,
      [id],
    );

    if (!results || results.length === 0) return null;

    const row = results[0];

    return {
      id: Number(row.id),
      name: String(row.name),
      email: String(row.email),
      age: Number(row.age),
    };
  } catch (error) {
    throw new Error('Fetch single failed: ' + error);
  }
};
