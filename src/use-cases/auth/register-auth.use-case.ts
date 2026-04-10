import { v4 as uuidv4 } from "uuid";
import { OrderStatusRepository } from "../../repositories/order-status.repository";
import { SessionRepository } from "../../repositories/session.repository";
import { UserRepository } from "../../repositories/user.repository";
import {
  AuthResult,
  RegisterInput,
  createAuthResult,
  ensurePasswordHash,
  seedDefaultOrderStatuses
} from "./auth-support";

export class RegisterAuthUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly sessionRepository: SessionRepository,
    private readonly orderStatusRepository: OrderStatusRepository
  ) {}

  async handler(input: RegisterInput): Promise<AuthResult> {
    const existentByEmail = await this.userRepository.findByEmail(input.email);

    if (existentByEmail) {
      console.log("Email already in use for registration:", input.email);
      throw new Error("Email already in use");
    }

    const tenantId = uuidv4();
    const passwordHash = await ensurePasswordHash(input.password);

    const user = await this.userRepository.create({
      tenantId,
      name: input.name,
      email: input.email,
      password: passwordHash
    });

    await seedDefaultOrderStatuses(this.orderStatusRepository, tenantId);

    console.log("User registered successfully:", user);

    return createAuthResult(user, this.sessionRepository, input.ipAddress, input.userAgent);
  }
}
