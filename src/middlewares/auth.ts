// middlewares/auth.ts
import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

// Ajusta los roles que uses en tu app, o deja string abierto
export type Role = "admin" | "teacher" | "student" | string;

export interface UserClaims extends JwtPayload {
  sub: string; // id de usuario (opcional pero común en JWT)
  email?: string;
  roles: Role[];
  permissions: string[];
}

// Extiende Express.Request para incluir req.user
declare module "express-serve-static-core" {
  interface Request {
    user?: UserClaims;
  }
}

function getTokenFromHeader(req: Request): string | null {
  const auth = req.header("authorization") || req.header("Authorization");
  if (!auth) return null;
  const [scheme, token] = auth.split(" ");
  if (scheme !== "Bearer" || !token) return null;
  return token;
}

export function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = getTokenFromHeader(req);
  if (!token) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ error: "JWT_SECRET no configurado" });
  }

  try {
    const decoded = jwt.verify(token, secret) as UserClaims;
    req.user = decoded;
    next();
  } catch {
    return res.status(403).json({ error: "Token inválido" });
  }
}

// Middleware para verificar roles
export function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    const hasRole =
      Array.isArray(req.user.roles) &&
      req.user.roles.some((role) => roles.includes(role));

    if (!hasRole) {
      return res.status(403).json({ error: "Permisos insuficientes" });
    }
    next();
  };
}

// Middleware para verificar permisos específicos
export function requirePermission(resource: string, action: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    const permission = `${resource}:${action}`;
    const hasPermission =
      Array.isArray(req.user.permissions) &&
      req.user.permissions.includes(permission);

    if (!hasPermission) {
      return res.status(403).json({ error: "Permiso denegado" });
    }
    next();
  };
}

export default { authenticateToken, requireRole, requirePermission };
