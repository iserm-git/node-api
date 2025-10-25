"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const alumnos_controller_1 = require("../controllers/alumnos.controller");
const validation_1 = require("../middlewares/validation");
const schemas_1 = require("../validators/schemas");
const router = (0, express_1.Router)();
/**
 * @route   GET /api/alumnos
 * @desc    Obtener todos los alumnos (con paginación y búsqueda)
 * @access  Public
 */
router.get("/", alumnos_controller_1.getAllAlumnos);
/**
 * @route   GET /api/alumnos/:id
 * @desc    Obtener alumno por ID
 * @access  Public
 */
router.get("/:id", alumnos_controller_1.getAlumnoById);
/**
 * @route   POST /api/alumnos
 * @desc    Crear nuevo alumno
 * @access  Public
 */
router.post("/", (0, validation_1.validate)(schemas_1.createAlumnoSchema), alumnos_controller_1.createAlumno);
/**
 * @route   PUT /api/alumnos/:id
 * @desc    Actualizar alumno
 * @access  Public
 */
router.put("/:id", (0, validation_1.validate)(schemas_1.updateAlumnoSchema), alumnos_controller_1.updateAlumno);
/**
 * @route   DELETE /api/alumnos/:id
 * @desc    Eliminar alumno
 * @access  Public
 */
router.delete("/:id", alumnos_controller_1.deleteAlumno);
exports.default = router;
//# sourceMappingURL=alumnos.routes.js.map