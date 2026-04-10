import { OrderStatusRepository } from "../../repositories";

export class ListOrderStatusUseCase {
  constructor(private readonly repository: OrderStatusRepository) {}

  async execute(input: { tenantId: string }) {
    return this.repository.findAll(input.tenantId);
  }
}
