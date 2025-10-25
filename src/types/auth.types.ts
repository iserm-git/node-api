export interface User {
  id: number;
  email: string;
  nombre: string;
  activo: boolean;
}

export interface UserWithRoles extends User {
  roles: string[];
  permissions: string[];
}

export interface JWTPayload {
  userId: number;
  email: string;
  roles: string[];
  permissions: string[];
  iat?: number;
  exp?: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  nombre: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    token: string;
    refreshToken?: string;
    user: UserWithRoles;
  };
  message?: string;
}

// Extender Request de Express para incluir user
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}
