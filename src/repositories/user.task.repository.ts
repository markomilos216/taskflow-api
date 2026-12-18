import { pool } from "../lib/db";
import { DbUserTask, Task } from "../types/task";

export const getTasksByUserId = async (userId: string): Promise<Task[]> => {
    const result = await pool.query<DbUserTask>(`
        SELECT id, title, status, user_id, created_at, updated_at FROM support_tasks
        WHERE user_id = $1
        `, [userId]);
    
    const rawTasks = result.rows;
    const tasks = rawTasks.map(task => mapRowToTask(task));

    return tasks;
}

export const findTaskById = async (userId: string, taskId: string): Promise<Task | null> => {
    const result = await pool.query<DbUserTask>(`
        SELECT id, title, status, user_id, created_at, updated_at FROM support_tasks
        WHERE user_id = $1
        AND id = $2
        `, [userId, taskId]);

    const row = result.rows[0];

    return row ? mapRowToTask(row) : null;
};

export const createTask = async (userId: string, title: string): Promise<Task> => {
    const result = await pool.query<DbUserTask>(`
            INSERT INTO support_tasks (title, user_id)
            VALUES ($1, $2)
            RETURNING id, title, status, user_id, created_at, updated_at;
        `, [title, userId]);

    const row = result.rows[0];

    if (!row) {
        throw new Error('Failed to create new task.');
    }
    return mapRowToTask(row);
};

export const updateTaskById = async (userId: string, taskId: string, title: string): Promise<Task | null> => {
    const result = await pool.query<DbUserTask>(`
        UPDATE support_tasks
        SET title = $1, updated_at = NOW()
        WHERE user_id = $2
        AND id = $3
        RETURNING id, title, status, user_id, created_at, updated_at
        `, [title, userId, taskId]);

    const row = result.rows[0];

    return row ? mapRowToTask(row) : null;
};

export const deleteTaskById = async (userId: string, taskId: string): Promise<boolean> => {
    const result = await pool.query(`
        DELETE FROM support_tasks
        WHERE user_id = $1
        AND id = $2  
    `, [userId, taskId]);

    return (result.rowCount ?? 0) > 0;
};

const mapRowToTask = (row: DbUserTask): Task => {
    return {
        id: row.id,
        title: row.title,
        status: row.status,
        userId: row.user_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at
    }
};