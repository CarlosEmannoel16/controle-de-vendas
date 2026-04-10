import { OrderRepository } from "../../repositories/order.repository";

export class ListOrdersByCustomerUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(customerId: string, tenantId: string) {
    return this.orderRepository.findByCustomerId(customerId, tenantId);
  }
}
