import { OrderStatusRepository } from "../../repositories";

export class CreateOrderStatusUseCase {
  constructor(private readonly repository: OrderStatusRepository) {}

  async execute(input: { tenantId: string; name: string; color: string }) {
    return this.repository.create(input);
  }
}
