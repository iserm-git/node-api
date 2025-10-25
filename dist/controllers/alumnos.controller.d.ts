import { Request, Response, NextFunction } from "express";
export declare const getAllAlumnos: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAlumnoById: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const createAlumno: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateAlumno: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteAlumno: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=alumnos.controller.d.ts.map