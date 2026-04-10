import { CustomerRepository, OrderStatusRepository, ProductRepository } from "../../repositories";
import { OrderRepository } from "../../repositories/order.repository";
import { GetOrderUserCaseOutput } from "../../types/types";

export class GetOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly customerRepository: CustomerRepository,
    private readonly orderStatusRepository: OrderStatusRepository,
    private readonly productRepository: ProductRepository
  ) {}

  async execute(id: string, tenantId: string): Promise<GetOrderUserCaseOutput | null> {
    let output: GetOrderUserCaseOutput | null = null;
    const order = await this.orderRepository.findById(id, tenantId);

    if (!order) return null;

    const productsIds = order.items.map((item) => item.productId);
    const products = await this.productRepository.findByIdsAndTenant(productsIds, tenantId);
    const productsMap = new Map(products.map((product) => [String(product.id), product]));

    output = {
      id: String(order.id),
      tenantId: order.tenantId,
      customerId: order.customerId,
      items: order.items.map((item) => ({
        quantity: Number(item.quantity),
        price: Number(item.price),
        productId: item.productId,
        productName: item.productName,
        imageUrl: productsMap.get(item.productId)?.imageUrls[0] || ""
      })),
      dateOfOrder: order.dateOfOrder,
      amount: Number(
        order.items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0)
      )
    };

    if (order.statusId) {
      const orderStatus = await this.orderStatusRepository.findById(order.statusId, tenantId);
      if (orderStatus) {
        output.status = {
          id: String(orderStatus.id),
          name: orderStatus.name,
          color: orderStatus.color
        };
      }
    }

    if (order && order.customerId) {
      const customer = await this.customerRepository.findByIdAndTenant(order.customerId, tenantId);
      if (customer) {
        output.customer = {
          id: String(customer.id),
          tenantId: customer.tenantId,
          name: customer.name,
          email: customer.emails[0] || "",
          phone: customer.phones[0] || ""
        };
      }
    }
    return output;
  }
}
