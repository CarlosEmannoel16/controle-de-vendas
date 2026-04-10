import jwt from "jsonwebtoken";
import { SessionRepository } from "../../repositories/session.repository";
import { UserRepository } from "../../repositories/user.repository";
import { AuthResult, createAuthResult } from "./auth-support";

export class RefreshAuthUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly sessionRepository: SessionRepository
  ) {}

  async handler(refreshToken: string): Promise<AuthResult> {
    const secret = process.env.JWT_SECRET ?? "dev-jwt-secret";

    let decoded: any;
    try {
      decoded = jwt.verify(refreshToken, secret);
    } catch {
      throw new Error("Invalid or expired refresh token");
    }

    const session = await this.sessionRepository.findActiveByRefreshTokenId(decoded.refreshTokenId);

    if (!session) {
      throw new Error("Refresh token not found or expired");
    }

    const user = await this.userRepository.findById(session.userId);

    if (!user) {
      throw new Error("User not found");
    }

    await this.sessionRepository.revokeByTokenId(session.tokenId);

    return createAuthResult(
      user,
      this.sessionRepository,
      session.ipAddress,
      session.userAgent,
      true
    );
  }
}
