import bcrypt from 'bcrypt';
import { IParentRepository, ParentWithUser } from '../../repositories/parentRepository';
import { AppError } from '../../../infrastructure/http/middleware/errorMiddleware';

interface CreateParentRequest {
    name: string;
    email: string;
    phone?: string;
    password?: string;
}

export class CreateParent {
    constructor(private parentRepository: IParentRepository) { }

    async execute({ name, email, phone, password }: CreateParentRequest): Promise<ParentWithUser> {
        // Verificar se email já existe
        const existingParent = await this.parentRepository.findByEmail(email);
        if (existingParent) {
            throw new AppError('Email already registered', 400);
        }

        // Se não fornecer senha, gerar uma senha padrão
        const finalPassword = password || '12345678';
        const hashedPassword = await bcrypt.hash(finalPassword, 10);

        const parent = await this.parentRepository.create({
            name,
            email,
            password: hashedPassword,
            phone
        });

        return parent;
    }
}
