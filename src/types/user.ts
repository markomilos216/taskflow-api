export type UserRole = 'USER' | 'ADMIN';

export type User = {
    id: string;
    email: string;
    role: UserRole;
    createdAt: Date;
};

export type DbUserRow = {
    id: string;
    email: string;
    role: UserRole;
    created_at: Date;
};

export type DbUserWithPasswordRow = DbUserRow & {
    password_hash: string | null;
}

export type TokenPayload = {
    userId: string;
    email: string;
    role: UserRole;
}