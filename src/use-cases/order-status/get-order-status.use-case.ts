import { OrderStatusRepository } from "../../repositories";

export class GetOrderStatusUseCase {
  constructor(private readonly repository: OrderStatusRepository) {}

  async execute(input: { id: string; tenantId: string }) {
    return this.repository.findById(input.id, input.tenantId);
  }
}
