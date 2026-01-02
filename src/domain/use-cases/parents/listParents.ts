import { IParentRepository, ParentWithUser } from '../../repositories/parentRepository';

export class ListParents {
    constructor(private parentRepository: IParentRepository) { }

    async execute(): Promise<ParentWithUser[]> {
        return this.parentRepository.findAll();
    }
}
