"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameProgressController = void 0;
class GameProgressController {
    constructor(logGameProgress, getPatientGameStats) {
        this.logGameProgress = logGameProgress;
        this.getPatientGameStats = getPatientGameStats;
        this.log = async (req, res, next) => {
            try {
                const progress = await this.logGameProgress.execute(req.body);
                res.status(201).json(progress);
            }
            catch (error) {
                next(error);
            }
        };
        this.getStats = async (req, res, next) => {
            try {
                const { id } = req.params;
                const stats = await this.getPatientGameStats.execute(id);
                res.status(200).json(stats);
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.GameProgressController = GameProgressController;
