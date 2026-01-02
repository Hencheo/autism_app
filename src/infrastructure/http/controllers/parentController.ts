import { Request, Response, NextFunction } from 'express';
import { ListParents } from '../../../domain/use-cases/parents/listParents';
import { CreateParent } from '../../../domain/use-cases/parents/createParent';

export class ParentController {
    constructor(
        private listParents: ListParents,
        private createParent: CreateParent
    ) { }

    list = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parents = await this.listParents.execute();

            // Transformar para formato da API
            const response = parents.map(p => ({
                id: p.id,
                userId: p.userId,
                name: p.user.name,
                email: p.user.email,
                phone: p.phone
            }));

            res.status(200).json(response);
        } catch (error) {
            next(error);
        }
    };

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, email, phone, password } = req.body;

            const parent = await this.createParent.execute({
                name,
                email,
                phone,
                password
            });

            res.status(201).json({
                id: parent.id,
                userId: parent.userId,
                name: parent.user.name,
                email: parent.user.email
            });
        } catch (error) {
            next(error);
        }
    };
}
