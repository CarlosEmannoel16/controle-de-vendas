import { OrderStatusRepository } from "../../repositories";

export class UpdateOrderStatusUseCase {
  constructor(private readonly repository: OrderStatusRepository) {}

  async execute(input: { id: string; tenantId: string; name?: string; color?: string }) {
    return this.repository.update(input.id, input.tenantId, {
      color: input.color,
      name: input.name
    });
  }
}
