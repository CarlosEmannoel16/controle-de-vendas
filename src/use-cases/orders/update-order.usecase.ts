import { OrderRepository } from "../../repositories/order.repository";
import { Order } from "../../domain/Order";
import { CustomerRepository, ProductRepository } from "../../repositories";
import { OrderMongoEntity } from "../../database/entities/mongo/order.mongo.entity";

export class UpdateOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
    private readonly customerRepository: CustomerRepository
  ) {}

  async execute(id: string, tenantId: string, data: Partial<Order>) {
    const updateData: Partial<OrderMongoEntity> = {};

    if (typeof data.customerId !== "undefined") {
      if (data.customerId?.trim()) {
        const customer = await this.customerRepository.findByIdAndTenant(data.customerId, tenantId);

        if (!customer) {
          throw new Error(`Customer with id ${data.customerId} not found`);
        }
      }

      updateData.customerId = data.customerId;
    }

    if (typeof data.dateOfOrder !== "undefined") {
      updateData.dateOfOrder = data.dateOfOrder;
    }

    if (typeof data.items !== "undefined") {
      const productsId = (data.items ?? []).map((item) => item.productId);
      const products = await this.productRepository.findByIdsAndTenant(productsId, tenantId);

      if (products.length !== productsId.length) {
        throw new Error("Some products not found");
      }

      const productsMap = new Map(products.map((product) => [String(product.id), product]));

      updateData.items = (data.items ?? []).map((item) => {
        const product = productsMap.get(item.productId);

        if (!product) {
          throw new Error(`Product with id ${item.productId} not found`);
        }

        return {
          productId: String(product.id),
          productName: product.name,
          quantity: item.quantity,
          price: product.price,
          amount: product.price * item.quantity
        };
      });
    }

    return this.orderRepository.update(id, tenantId, updateData);
  }
}
