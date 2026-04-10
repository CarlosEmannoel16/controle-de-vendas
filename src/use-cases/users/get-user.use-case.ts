import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { UserRepository } from "../../repositories/user.repository";

type GetUserInput = {
  tenantId: string;
  id: string;
};

export class GetUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async handler(input: GetUserInput): Promise<UserPostgresEntity | null> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    return this.userRepository.findByIdAndTenant(input.id, input.tenantId);
  }
}
