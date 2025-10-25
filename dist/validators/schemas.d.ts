import { z } from "zod";
export declare const createAlumnoSchema: z.ZodObject<{
    body: z.ZodObject<{
        matricula: z.ZodString;
        nombre: z.ZodString;
        apellidoPaterno: z.ZodOptional<z.ZodString>;
        apellidoMaterno: z.ZodOptional<z.ZodString>;
        curp: z.ZodOptional<z.ZodString>;
        carreraId: z.ZodOptional<z.ZodNumber>;
        activo: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateAlumnoSchema: z.ZodObject<{
    body: z.ZodObject<{
        matricula: z.ZodOptional<z.ZodString>;
        nombre: z.ZodOptional<z.ZodString>;
        apellidoPaterno: z.ZodOptional<z.ZodString>;
        apellidoMaterno: z.ZodOptional<z.ZodString>;
        curp: z.ZodOptional<z.ZodString>;
        carreraId: z.ZodOptional<z.ZodNumber>;
        activo: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createProfesorSchema: z.ZodObject<{
    body: z.ZodObject<{
        clave: z.ZodString;
        nombre: z.ZodString;
        apellidoPaterno: z.ZodOptional<z.ZodString>;
        apellidoMaterno: z.ZodOptional<z.ZodString>;
        carreraId: z.ZodOptional<z.ZodNumber>;
        email: z.ZodOptional<z.ZodString>;
        telefono: z.ZodOptional<z.ZodString>;
        fechaIngreso: z.ZodOptional<z.ZodString>;
        activo: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateProfesorSchema: z.ZodObject<{
    body: z.ZodObject<{
        clave: z.ZodOptional<z.ZodString>;
        nombre: z.ZodOptional<z.ZodString>;
        apellidoPaterno: z.ZodOptional<z.ZodString>;
        apellidoMaterno: z.ZodOptional<z.ZodString>;
        carreraId: z.ZodOptional<z.ZodNumber>;
        email: z.ZodOptional<z.ZodString>;
        telefono: z.ZodOptional<z.ZodString>;
        fechaIngreso: z.ZodOptional<z.ZodString>;
        activo: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createMateriaSchema: z.ZodObject<{
    body: z.ZodObject<{
        clave: z.ZodString;
        nombre: z.ZodString;
        creditos: z.ZodNumber;
        activo: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateMateriaSchema: z.ZodObject<{
    body: z.ZodObject<{
        clave: z.ZodOptional<z.ZodString>;
        nombre: z.ZodOptional<z.ZodString>;
        creditos: z.ZodOptional<z.ZodNumber>;
        activo: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createGrupoSchema: z.ZodObject<{
    body: z.ZodObject<{
        clave: z.ZodString;
        nombre: z.ZodString;
        carreraId: z.ZodNumber;
        limiteAlumnos: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateGrupoSchema: z.ZodObject<{
    body: z.ZodObject<{
        clave: z.ZodOptional<z.ZodString>;
        nombre: z.ZodOptional<z.ZodString>;
        carreraId: z.ZodOptional<z.ZodNumber>;
        limiteAlumnos: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createAsistenciaSchema: z.ZodObject<{
    body: z.ZodObject<{
        alumnoId: z.ZodNumber;
        grupoId: z.ZodNumber;
        materiaId: z.ZodNumber;
        fecha: z.ZodString;
        estado: z.ZodEnum<{
            presente: "presente";
            ausente: "ausente";
            retardo: "retardo";
            justificado: "justificado";
        }>;
        observaciones: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateAsistenciaSchema: z.ZodObject<{
    body: z.ZodObject<{
        estado: z.ZodOptional<z.ZodEnum<{
            presente: "presente";
            ausente: "ausente";
            retardo: "retardo";
            justificado: "justificado";
        }>>;
        observaciones: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createCalificacionSchema: z.ZodObject<{
    body: z.ZodObject<{
        alumnoId: z.ZodNumber;
        grupoId: z.ZodNumber;
        materiaId: z.ZodNumber;
        evaluacion: z.ZodString;
        calificacion: z.ZodNumber;
        capturadaPor: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateCalificacionSchema: z.ZodObject<{
    body: z.ZodObject<{
        calificacion: z.ZodOptional<z.ZodNumber>;
        capturadaPor: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=schemas.d.ts.map