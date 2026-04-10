import { OrderRepository } from "../../repositories/order.repository";

type ListOrdersInput = {
  tenantId: string;
  id: string;
  items: {
    productId: string;
    price: number;
    quantity: number;
    amount: number;
  }[];
  dateOfOrder: Date;
  statusId: string;
  customerId?: string;
  amount: number;
};

export class ListOrdersUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(tenantId: string): Promise<ListOrdersInput[]> {
    const result = await this.orderRepository.findAll(tenantId);
    return result.map((order) => ({
      tenantId: order.tenantId,
      id: String(order.id),
      items: order.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        amount: item.amount
      })),
      dateOfOrder: order.dateOfOrder,
      statusId: order.statusId,
      customerId: order.customerId,
      amount: order.items.reduce((total, item) => total + item.amount, 0)
    }));
  }
}
