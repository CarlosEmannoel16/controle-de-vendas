import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { UserRepository } from "../../repositories/user.repository";

type ListUsersInput = {
  tenantId: string;
};

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async handler(input: ListUsersInput): Promise<UserPostgresEntity[]> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    return this.userRepository.findAllByTenant(input.tenantId);
  }
}
