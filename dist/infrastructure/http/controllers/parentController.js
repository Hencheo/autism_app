"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParentController = void 0;
class ParentController {
    constructor(listParents, createParent) {
        this.listParents = listParents;
        this.createParent = createParent;
        this.list = async (req, res, next) => {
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
            }
            catch (error) {
                next(error);
            }
        };
        this.create = async (req, res, next) => {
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
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.ParentController = ParentController;
