import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { UserRepository } from "../../repositories/user.repository";

type UpdateUserInput = {
  tenantId: string;
  id: string;
  name?: string;
  email?: string;
  password?: string;
};

export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async handler(input: UpdateUserInput): Promise<UserPostgresEntity> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const currentUser = await this.userRepository.findByIdAndTenant(input.id, input.tenantId);

    if (!currentUser) {
      throw new Error("User not found");
    }

    const updatedUser: UserPostgresEntity = {
      ...currentUser,
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.email !== undefined ? { email: input.email } : {}),
      ...(input.password !== undefined ? { password: input.password } : {})
    };

    return this.userRepository.save(updatedUser);
  }
}
