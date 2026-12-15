import dotenv from 'dotenv';

dotenv.config();

const checkRequiredEnvVariables = (key: string): string => {
    const value = process.env[key];

    if (!value?.trim()) {
        throw new Error(`Missing env variable for ${key}`);
    }

    return value;
}

export const env = {
    port: Number(process.env.PORT ?? 3000),
    isProduction: (process.env.NODE_ENV ?? 'development') === 'production',
    nodeEnv: process.env.NODE_ENV ?? 'development',
    logLevel: process.env.LOG_LEVEL ?? 'info',
    databaseUrl: checkRequiredEnvVariables('DATABASE_URL'),
    jwtAccessSecret: checkRequiredEnvVariables('JWT_SECRET'),
    jwtAccessExpiresIn: checkRequiredEnvVariables('JWT_ACCESS_EXPIRES_IN')
} as const;