export type User = {
    id: string;
    email: string;
    role: string;
    createdAt: Date;
};

export type dbUserRow = {
    id: string;
    email: string;
    role: string;
    created_at: Date;
};

export type dbUserWithPasswordRow = dbUserRow & {
    password_hash: string | null;
}