import { SessionRepository } from "../../repositories/session.repository";
import { UserRepository } from "../../repositories/user.repository";
import { AuthResult, LoginInput, createAuthResult, verifyPassword } from "./auth-support";

export class LoginAuthUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly sessionRepository: SessionRepository
  ) {}

  async handler(input: LoginInput): Promise<AuthResult> {
    const user = await this.userRepository.findByEmail(input.email);
    console.log("User found for login:", user);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const passwordMatch = await verifyPassword(input.password, user.password);

    if (!passwordMatch) {
      console.log("Invalid password attempt for email:", input.email);
      throw new Error("Invalid credentials");
    }

    console.log("User logged in successfully:", user);
    return createAuthResult(user, this.sessionRepository, input.ipAddress, input.userAgent);
  }
}
