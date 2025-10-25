"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCalificacionSchema = exports.createCalificacionSchema = exports.updateAsistenciaSchema = exports.createAsistenciaSchema = exports.updateGrupoSchema = exports.createGrupoSchema = exports.updateMateriaSchema = exports.createMateriaSchema = exports.updateProfesorSchema = exports.createProfesorSchema = exports.updateAlumnoSchema = exports.createAlumnoSchema = void 0;
const zod_1 = require("zod");
// Alumno
exports.createAlumnoSchema = zod_1.z.object({
    body: zod_1.z.object({
        matricula: zod_1.z.string().min(1, "La matrícula es requerida").max(20),
        nombre: zod_1.z.string().min(1, "El nombre es requerido").max(100),
        apellidoPaterno: zod_1.z.string().max(100).optional(),
        apellidoMaterno: zod_1.z.string().max(100).optional(),
        curp: zod_1.z.string().length(18, "El CURP debe tener 18 caracteres").optional(),
        carreraId: zod_1.z.number().int().positive().optional(),
        activo: zod_1.z.boolean().optional().default(true),
    }),
});
exports.updateAlumnoSchema = zod_1.z.object({
    body: zod_1.z.object({
        matricula: zod_1.z.string().min(1).max(20).optional(),
        nombre: zod_1.z.string().min(1).max(100).optional(),
        apellidoPaterno: zod_1.z.string().max(100).optional(),
        apellidoMaterno: zod_1.z.string().max(100).optional(),
        curp: zod_1.z.string().length(18).optional(),
        carreraId: zod_1.z.number().int().positive().optional(),
        activo: zod_1.z.boolean().optional(),
    }),
});
// Profesor
exports.createProfesorSchema = zod_1.z.object({
    body: zod_1.z.object({
        clave: zod_1.z.string().min(1, "La clave es requerida").max(20),
        nombre: zod_1.z.string().min(1, "El nombre es requerido").max(100),
        apellidoPaterno: zod_1.z.string().max(100).optional(),
        apellidoMaterno: zod_1.z.string().max(100).optional(),
        carreraId: zod_1.z.number().int().positive().optional(),
        email: zod_1.z.string().email("Email inválido").max(100).optional(),
        telefono: zod_1.z.string().max(20).optional(),
        fechaIngreso: zod_1.z.string().optional(),
        activo: zod_1.z.boolean().optional().default(true),
    }),
});
exports.updateProfesorSchema = zod_1.z.object({
    body: zod_1.z.object({
        clave: zod_1.z.string().min(1).max(20).optional(),
        nombre: zod_1.z.string().min(1).max(100).optional(),
        apellidoPaterno: zod_1.z.string().max(100).optional(),
        apellidoMaterno: zod_1.z.string().max(100).optional(),
        carreraId: zod_1.z.number().int().positive().optional(),
        email: zod_1.z.string().email().max(100).optional(),
        telefono: zod_1.z.string().max(20).optional(),
        fechaIngreso: zod_1.z.string().optional(),
        activo: zod_1.z.boolean().optional(),
    }),
});
// Materia
exports.createMateriaSchema = zod_1.z.object({
    body: zod_1.z.object({
        clave: zod_1.z.string().min(1, "La clave es requerida").max(20),
        nombre: zod_1.z.string().min(1, "El nombre es requerido").max(200),
        creditos: zod_1.z.number().int().min(0).max(32767),
        activo: zod_1.z.boolean().optional().default(true),
    }),
});
exports.updateMateriaSchema = zod_1.z.object({
    body: zod_1.z.object({
        clave: zod_1.z.string().min(1).max(20).optional(),
        nombre: zod_1.z.string().min(1).max(200).optional(),
        creditos: zod_1.z.number().int().min(0).max(32767).optional(),
        activo: zod_1.z.boolean().optional(),
    }),
});
// Grupo
exports.createGrupoSchema = zod_1.z.object({
    body: zod_1.z.object({
        clave: zod_1.z.string().min(1, "La clave es requerida").max(20),
        nombre: zod_1.z.string().min(1, "El nombre es requerido").max(100),
        carreraId: zod_1.z.number().int().positive("La carrera es requerida"),
        limiteAlumnos: zod_1.z.number().int().min(1).max(100).optional().default(30),
    }),
});
exports.updateGrupoSchema = zod_1.z.object({
    body: zod_1.z.object({
        clave: zod_1.z.string().min(1).max(20).optional(),
        nombre: zod_1.z.string().min(1).max(100).optional(),
        carreraId: zod_1.z.number().int().positive().optional(),
        limiteAlumnos: zod_1.z.number().int().min(1).max(100).optional(),
    }),
});
// Asistencia
exports.createAsistenciaSchema = zod_1.z.object({
    body: zod_1.z.object({
        alumnoId: zod_1.z.number().int().positive("El ID del alumno es requerido"),
        grupoId: zod_1.z.number().int().positive("El ID del grupo es requerido"),
        materiaId: zod_1.z.number().int().positive("El ID de la materia es requerido"),
        fecha: zod_1.z.string().datetime("Fecha inválida"),
        estado: zod_1.z.enum(["presente", "ausente", "retardo", "justificado"]),
        observaciones: zod_1.z.string().optional(),
    }),
});
exports.updateAsistenciaSchema = zod_1.z.object({
    body: zod_1.z.object({
        estado: zod_1.z
            .enum(["presente", "ausente", "retardo", "justificado"])
            .optional(),
        observaciones: zod_1.z.string().optional(),
    }),
});
// Calificacion
exports.createCalificacionSchema = zod_1.z.object({
    body: zod_1.z.object({
        alumnoId: zod_1.z.number().int().positive("El ID del alumno es requerido"),
        grupoId: zod_1.z.number().int().positive("El ID del grupo es requerido"),
        materiaId: zod_1.z.number().int().positive("El ID de la materia es requerido"),
        evaluacion: zod_1.z.string().min(1, "La evaluación es requerida").max(50),
        calificacion: zod_1.z
            .number()
            .min(0, "La calificación mínima es 0")
            .max(10, "La calificación máxima es 10"),
        capturadaPor: zod_1.z.number().int().positive().optional(),
    }),
});
exports.updateCalificacionSchema = zod_1.z.object({
    body: zod_1.z.object({
        calificacion: zod_1.z.number().min(0).max(10).optional(),
        capturadaPor: zod_1.z.number().int().positive().optional(),
    }),
});
//# sourceMappingURL=schemas.js.map