import { NextFunction, Request, Response } from "express";

/**
 * Middleware para verificar a presença do tenantId no header da requisição.
 * Retorna 401 se não houver tenantId.
 */
export function checkTenantId(req: Request, res: Response, next: NextFunction) {
  const tenantId = req.headers["x-tenant-id"] || req.headers["tenant-id"];

  if (!tenantId || typeof tenantId !== "string" || tenantId.trim() === "") {
    console.log("tenantId header is missing or invalid");
    return res.status(401).json({
      error: "tenantId header is required"
    });
  }

  req.tenantId = tenantId;
  next();
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare global {
  namespace Express {
    interface Request {
      tenantId?: string;
    }
  }
}
