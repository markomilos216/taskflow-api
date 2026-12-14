import { pool } from "../lib/db";
import { dbUserRow, User } from "../types/user";

export const findUserByEmail = async (email: string): Promise<User | null> => {
    const result = await pool.query<dbUserRow>(
        `SELECT id, email, role, created_at 
        FROM users 
        WHERE email = $1`,
        [email]
    );

    const row = result.rows[0];

    return row ? mapRowToUser(row) : null;
}

export const createUser = async (email: string, passwordHash: string): Promise<User> => {
    const result = await pool.query<dbUserRow>(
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

const mapRowToUser = (row: dbUserRow): User => {
    return {
        id: row.id,
        email: row.email,
        role: row.role,
        createdAt: row.created_at
    }
};