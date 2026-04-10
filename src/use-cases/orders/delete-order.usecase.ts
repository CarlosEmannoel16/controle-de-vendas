import { OrderRepository } from "../../repositories/order.repository";

export class DeleteOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(id: string, tenantId: string) {
    return this.orderRepository.delete(id, tenantId);
  }
}
