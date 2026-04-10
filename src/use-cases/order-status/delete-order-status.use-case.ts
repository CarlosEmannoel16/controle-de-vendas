import { OrderStatusRepository } from "../../repositories";

export class DeleteOrderStatusUseCase {
  constructor(private readonly repository: OrderStatusRepository) {}

  async execute(input: { id: string; tenantId: string }) {
    return this.repository.delete(input.id, input.tenantId);
  }
}
