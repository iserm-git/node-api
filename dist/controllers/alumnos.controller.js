"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAlumno = exports.updateAlumno = exports.createAlumno = exports.getAlumnoById = exports.getAllAlumnos = void 0;
const database_1 = __importDefault(require("../config/database"));
const getAllAlumnos = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = "" } = req.query;
        const skip = (Number(page) - 1) * Number(limit);
        const where = search
            ? {
                OR: [
                    { nombre: { contains: String(search) } },
                    { matricula: { contains: String(search) } },
                    { apellidoPaterno: { contains: String(search) } },
                    { apellidoMaterno: { contains: String(search) } },
                ],
            }
            : {};
        const [alumnos, total] = await Promise.all([
            database_1.default.alumno.findMany({
                where,
                skip,
                take: Number(limit),
                include: {
                    carrera: {
                        select: { id: true, clave: true, nombre: true },
                    },
                },
                orderBy: { createdAt: "desc" },
            }),
            database_1.default.alumno.count({ where }),
        ]);
        res.json({
            success: true,
            data: alumnos,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / Number(limit)),
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllAlumnos = getAllAlumnos;
const getAlumnoById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const alumno = await database_1.default.alumno.findUnique({
            where: { id: BigInt(id) },
            include: {
                carrera: true,
                inscripciones: {
                    include: {
                        grupo: {
                            include: { carrera: true },
                        },
                    },
                },
            },
        });
        if (!alumno) {
            return res.status(404).json({
                success: false,
                message: "Alumno no encontrado",
            });
        }
        res.json({
            success: true,
            data: alumno,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAlumnoById = getAlumnoById;
const createAlumno = async (req, res, next) => {
    try {
        const data = req.body;
        const alumno = await database_1.default.alumno.create({
            data: {
                ...data,
                carreraId: data.carreraId ? BigInt(data.carreraId) : undefined,
            },
            include: {
                carrera: true,
            },
        });
        res.status(201).json({
            success: true,
            message: "Alumno creado exitosamente",
            data: alumno,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createAlumno = createAlumno;
const updateAlumno = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const alumno = await database_1.default.alumno.update({
            where: { id: BigInt(id) },
            data: {
                ...data,
                carreraId: data.carreraId ? BigInt(data.carreraId) : undefined,
            },
            include: {
                carrera: true,
            },
        });
        res.json({
            success: true,
            message: "Alumno actualizado exitosamente",
            data: alumno,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateAlumno = updateAlumno;
const deleteAlumno = async (req, res, next) => {
    try {
        const { id } = req.params;
        await database_1.default.alumno.delete({
            where: { id: BigInt(id) },
        });
        res.json({
            success: true,
            message: "Alumno eliminado exitosamente",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteAlumno = deleteAlumno;
//# sourceMappingURL=alumnos.controller.js.map