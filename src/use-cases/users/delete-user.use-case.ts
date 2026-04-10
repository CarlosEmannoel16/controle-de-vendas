import { UserRepository } from "../../repositories/user.repository";

type DeleteUserInput = {
  tenantId: string;
  id: string;
};

export class DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async handler(input: DeleteUserInput): Promise<void> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const currentUser = await this.userRepository.findByIdAndTenant(input.id, input.tenantId);

    if (!currentUser) {
      throw new Error("User not found");
    }

    await this.userRepository.deleteByIdAndTenant(input.id, input.tenantId);
  }
}
