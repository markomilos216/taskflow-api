import path from 'node:path';
import fs from 'node:fs';
import { pool } from '../lib/db';
import { logger } from '../config/logger';

const migrationsDirectory = path.join(process.cwd(), 'migrations');

const createMigrationsTableSql = `
    CREATE TABLE IF NOT EXISTS migrations(
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
`;

type MigrationRow = {
    name: string
};

const getMigrationFiles = (): string[] => {
    return fs.readdirSync(migrationsDirectory)
            .filter(file => file.endsWith('.sql'))
            .sort();
}

const getExecutedMigrations = async (): Promise<string[]> => {
    const result = await pool.query<MigrationRow>(
        'SELECT name FROM migrations ORDER BY name'
    );

    return result.rows.map((row: MigrationRow) => row.name);
};

const runMigration = async (fileName: string): Promise<void> => {
    const sql = fs.readFileSync(path.join(migrationsDirectory, fileName), 'utf-8');
    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('INSERT INTO migrations(name) VALUES($1)', [fileName]);
        await client.query('COMMIT');

        logger.info(`Migration completed ${fileName}`);
    } catch(err) {
        await client.query('ROLLBACK');
        throw err
    } finally {
        client.release();
    }
}

const migrate = async (): Promise<void> => {
    await pool.query(createMigrationsTableSql);

    const executed = new Set(await getExecutedMigrations());
    const pending = getMigrationFiles().filter((file) => !executed.has(file));

    if(pending.length === 0) {
        logger.info('No pending migrations');
    }

    for(const fileName of pending) {
        await runMigration(fileName);
    }

    logger.info('All migrations completed');
}

migrate()
    .catch((error) => {
        logger.error(error);
        process.exit(1);
    }).finally(() => pool.end());