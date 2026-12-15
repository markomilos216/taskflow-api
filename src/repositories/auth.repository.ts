import { pool } from "../lib/db";
import { DbUserRow, DbUserWithPasswordRow, User } from "../types/user";

export const findUserByEmail = async (email: string): Promise<User | null> => {
    const result = await pool.query<DbUserRow>(
        `SELECT id, email, role, created_at 
        FROM users 
        WHERE email = $1`,
        [email]
    );

    const row = result.rows[0];

    return row ? mapRowToUser(row) : null;
}

export const createUser = async (email: string, passwordHash: string): Promise<User> => {
    const result = await pool.query<DbUserRow>(
        `
            INSERT INTO users (email, password_hash)
            VALUES($1, $2)
            RETURNING id, email, role, created_at        
        `, [email, passwordHash]);
    
    const row = result.rows[0];

    if (!row) {
        throw new Error('Failed to create user');
    }

    return mapRowToUser(row);  
};

export const findUserByEmailWithPassword = async (email: string): Promise<DbUserWithPasswordRow | null> => {
    const result = await pool.query<DbUserWithPasswordRow>(
        `
            SELECT id, email, role, password_hash, created_at
            FROM users
            WHERE email = $1;
        `, [email]
    );

    return result.rows[0] ?? null;
}

const mapRowToUser = (row: DbUserRow): User => {
    return {
        id: row.id,
        email: row.email,
        role: row.role,
        createdAt: row.created_at
    }
};