"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogGameProgress = void 0;
class LogGameProgress {
    constructor(gameProgressRepository) {
        this.gameProgressRepository = gameProgressRepository;
    }
    async execute(request) {
        return this.gameProgressRepository.save(request);
    }
}
exports.LogGameProgress = LogGameProgress;
