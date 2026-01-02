"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListParents = void 0;
class ListParents {
    constructor(parentRepository) {
        this.parentRepository = parentRepository;
    }
    async execute() {
        return this.parentRepository.findAll();
    }
}
exports.ListParents = ListParents;
