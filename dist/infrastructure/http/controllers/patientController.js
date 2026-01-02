"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatientController = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class PatientController {
    constructor(listPatients, createPatient, getPatientGameStats) {
        this.listPatients = listPatients;
        this.createPatient = createPatient;
        this.getPatientGameStats = getPatientGameStats;
        this.list = async (req, res, next) => {
            try {
                // req.user is populated by authenticate middleware
                // @ts-ignore
                const userId = req.user.id;
                const patients = await this.listPatients.execute(userId);
                res.status(200).json(patients);
            }
            catch (error) {
                next(error);
            }
        };
        // Novo endpoint: listar filhos (pacientes) do parent logado
        this.listByParent = async (req, res, next) => {
            try {
                // @ts-ignore
                const userId = req.user.id;
                // Buscar o parentProfile do usuário logado
                const parentProfile = await prisma.parentProfile.findUnique({
                    where: { userId }
                });
                if (!parentProfile) {
                    return res.status(404).json({
                        status: 'error',
                        message: 'Parent profile not found for this user'
                    });
                }
                // Buscar pacientes pelo parentId
                const patients = await prisma.patientProfile.findMany({
                    where: { parentId: parentProfile.id },
                    include: {
                        gameSessions: {
                            orderBy: { timestamp: 'desc' },
                            take: 5
                        }
                    }
                });
                res.status(200).json(patients);
            }
            catch (error) {
                next(error);
            }
        };
        this.create = async (req, res, next) => {
            try {
                // @ts-ignore
                const creatorUserId = req.user.id;
                // @ts-ignore
                const creatorRole = req.user.role;
                let parentId = req.body.parentId;
                // Se o usuário for PARENT e não fornecer parentId, buscar do perfil
                if (!parentId && creatorRole === 'PARENT') {
                    const parentProfile = await prisma.parentProfile.findUnique({
                        where: { userId: creatorUserId }
                    });
                    if (parentProfile) {
                        parentId = parentProfile.id;
                    }
                }
                // Se ainda não tiver parentId (PROFESSIONAL sem informar), retornar erro claro
                if (!parentId) {
                    return res.status(400).json({
                        status: 'error',
                        message: 'parentId is required. Professionals must specify a parent when creating a patient.',
                        field: 'parentId'
                    });
                }
                const patient = await this.createPatient.execute({
                    ...req.body,
                    parentId,
                    creatorUserId,
                    creatorRole
                });
                res.status(201).json(patient);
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
exports.PatientController = PatientController;
