import { compare, hash } from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { SessionPostgresEntity } from "../../database/entities/postgres/session.postgres.entity";
import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { OrderStatusRepository } from "../../repositories/order-status.repository";
import { SessionRepository } from "../../repositories/session.repository";

export type RegisterInput = {
  tenantId?: string;
  name: string;
  email: string;
  password: string;
  ipAddress?: string;
  userAgent?: string;
};

export type LoginInput = {
  email: string;
  password: string;
  ipAddress?: string;
  userAgent?: string;
};

export type AuthResult = {
  token: string;
  refreshToken: string;
  user: Pick<UserPostgresEntity, "id" | "tenantId" | "name" | "email">;
  session: Pick<
    SessionPostgresEntity,
    "id" | "tokenId" | "createdAt" | "expiresAt" | "ipAddress" | "userAgent"
  >;
};

export const ensurePasswordHash = async (password: string): Promise<string> => {
  return hash(password, 10);
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return compare(password, hashedPassword);
};

export const seedDefaultOrderStatuses = async (
  orderStatusRepository: OrderStatusRepository,
  tenantId: string
): Promise<void> => {
  const existingStatuses = await orderStatusRepository.findAll(tenantId);

  if (existingStatuses.length > 0) {
    return;
  }

  await Promise.all([
    orderStatusRepository.create({
      tenantId,
      name: "Pendente",
      color: "#F59E0B"
    }),
    orderStatusRepository.create({
      tenantId,
      name: "Concluido",
      color: "#10B981"
    }),
    orderStatusRepository.create({
      tenantId,
      name: "Cancelado",
      color: "#EF4444"
    })
  ]);
};

export const createAuthResult = async (
  user: UserPostgresEntity,
  sessionRepository: SessionRepository,
  ipAddress?: string | null,
  userAgent?: string | null,
  skipExistingSessionRevocation: boolean = false
): Promise<AuthResult> => {
  if (!skipExistingSessionRevocation) {
    const existingSession = await sessionRepository.findActiveByTenantIdAndIp(
      user.tenantId,
      ipAddress ?? null
    );

    if (existingSession) {
      await sessionRepository.revokeByTokenId(existingSession.tokenId);
    }
  }

  const tokenId = uuidv4();
  const refreshTokenId = uuidv4();
  const secret = process.env.JWT_SECRET ?? "dev-jwt-secret";
  const accessTokenExpiresInSeconds = 60 * 60 * 60;
  const refreshTokenExpiresInSeconds = 60 * 60 * 24 * 7;

  const accessTokenExpiresAt = new Date(Date.now() + accessTokenExpiresInSeconds * 1000);
  const refreshTokenExpiresAt = new Date(Date.now() + refreshTokenExpiresInSeconds * 1000);

  const token = jwt.sign(
    {
      tenantId: user.tenantId,
      tokenId
    },
    secret,
    {
      subject: user.id,
      expiresIn: accessTokenExpiresInSeconds
    }
  );

  const refreshToken = jwt.sign(
    {
      tenantId: user.tenantId,
      refreshTokenId
    },
    secret,
    {
      subject: user.id,
      expiresIn: refreshTokenExpiresInSeconds
    }
  );

  const session = await sessionRepository.create({
    userId: user.id,
    tenantId: user.tenantId,
    tokenId,
    refreshTokenId,
    ipAddress: ipAddress ?? null,
    userAgent: userAgent ?? null,
    expiresAt: accessTokenExpiresAt,
    refreshExpiresAt: refreshTokenExpiresAt,
    revokedAt: null
  });

  return {
    token,
    refreshToken,
    user: {
      id: user.id,
      tenantId: user.tenantId,
      name: user.name,
      email: user.email
    },
    session: {
      id: session.id,
      tokenId: session.tokenId,
      createdAt: session.createdAt,
      expiresAt: session.expiresAt,
      ipAddress: session.ipAddress,
      userAgent: session.userAgent
    }
  };
};
