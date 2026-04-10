import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { SessionRepository } from "../repositories/session.repository";

type AuthTokenPayload = JwtPayload & {
  tenantId: string;
  tokenId: string;
};

const sessionRepository = new SessionRepository();

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authorization = req.header("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      res.status(401).json({ error: "Missing access token" });
      return;
    }

    const token = authorization.replace("Bearer ", "").trim();
    const secret = process.env.JWT_SECRET ?? "dev-jwt-secret";

    const payload = jwt.verify(token, secret) as AuthTokenPayload;
    console.log("Decoded JWT payload:", payload);

    if (!payload?.sub || !payload?.tenantId || !payload?.tokenId) {
      res.status(401).json({ error: "Invalid access token" });
      return;
    }

    const session = await sessionRepository.findActiveByTokenId(payload.tokenId);

    if (!session) {
      res.status(401).json({ error: "Session not found" });
      return;
    }

    if (session.userId !== payload.sub || session.tenantId !== payload.tenantId) {
      res.status(401).json({ error: "Invalid session" });
      return;
    }

    if (session.expiresAt.getTime() <= Date.now()) {
      res.status(401).json({ error: "Session expired" });
      return;
    }

    (req as Request & { authUserId?: string }).authUserId = String(payload.sub);
    (req as Request & { authTenantId?: string }).authTenantId = payload.tenantId;
    // req.headers["x-tenant-id"] = payload.tenantId;

    console.log(`Authenticated user for tenant ${req.headers["x-tenant-id"]}`);

    next();
  } catch {
    res.status(401).json({ error: "Invalid access token" });
  }
};
