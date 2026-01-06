import { Request, Response, NextFunction } from 'express';
export interface UserPayload {
    id: string;
    email: string;
    role: 'admin' | 'analyst' | 'viewer';
    tenantId: string;
}
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
export declare const authenticateToken: (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
export declare const authorizeRoles: (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
export declare const validateEntraToken: (token: string) => Promise<UserPayload | null>;
//# sourceMappingURL=auth.d.ts.map