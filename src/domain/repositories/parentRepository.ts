import { ParentProfile, User } from '@prisma/client';

export interface ParentWithUser extends ParentProfile {
    user: Pick<User, 'name' | 'email'>;
}

export interface IParentRepository {
    findAll(): Promise<ParentWithUser[]>;
    findById(id: string): Promise<ParentWithUser | null>;
    create(data: {
        name: string;
        email: string;
        password: string;
        phone?: string;
    }): Promise<ParentWithUser>;
    findByEmail(email: string): Promise<ParentWithUser | null>;
}
