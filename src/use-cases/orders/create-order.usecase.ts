import { OrderRepository } from "../../repositories/order.repository";
import { CustomerRepository, OrderStatusRepository, ProductRepository } from "../../repositories";

export type CreateOrderInput = {
  tenantId: string;
  customerId?: string;
  items: {
    productId: string;
    quantity: number;
  }[];
  dateOfOrder?: Date;
  statusId?: string;
};

export class CreateOrderUseCase {
  constructor(
    private repository: OrderRepository,
    private readonly productRepository: ProductRepository,
    private readonly customerRepository: CustomerRepository,
    private readonly orderStatusRepository: OrderStatusRepository
  ) {}

  async handler(data: CreateOrderInput) {
    if (!data.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }
    const productsId = data.items?.map((item) => item.productId) ?? [];

    const products = await this.productRepository.findByIdsAndTenant(
      productsId,
      data.tenantId ?? ""
    );

    console.log("Produtos encontrados:", products);

    if (products.length !== productsId.length) {
      throw new Error("Some products not found");
    }

    const productsMap = new Map(products.map((p) => [String(p.id), p]));
    console.log("Products Map:", productsMap);

    for (const item of data.items ?? []) {
      console.log(item);
      const product = productsMap.get(item.productId);

      if (!product) {
        throw new Error(`Product with id ${item.productId} not found`);
      }

      if (product.quantity < item.quantity) {
        throw new Error(
          `Not enough quantity for product ${product.name}. Available: ${product.quantity}, requested: ${item.quantity}`
        );
      }
    }

    if (data.customerId?.trim()) {
      const customer = await this.customerRepository.findByIdAndTenant(
        data.customerId ?? "",
        data.tenantId ?? ""
      );

      if (!customer) {
        throw new Error(`Customer with id ${data.customerId} not found`);
      }
    }

    console.log("Decrementando quantidade dos produtos...");
    for (const item of data.items ?? []) {
      await this.productRepository.decrementQuantities(
        item.productId,
        data.tenantId ?? "",
        item.quantity
      );
    }

    let statusId;

    if (data.statusId) {
      const defaultStatus = await this.orderStatusRepository.findById(data.statusId, data.tenantId);
      statusId = defaultStatus?.id.toString();
    }

    console.log("Data.items:", data.items);

    console.log("Criando pedido...");

    return this.repository.create({
      customerId: data?.customerId,
      dateOfOrder: data.dateOfOrder ?? new Date(),
      items:
        data.items?.map((item) => ({
          productId: String(productsMap.get(item.productId)?.id),
          productName: productsMap.get(item.productId)?.name ?? "",
          quantity: item.quantity,
          price: productsMap.get(item.productId)?.price ?? 0,
          amount: (productsMap.get(item.productId)?.price ?? 0) * item.quantity
        })) ?? [],
      tenantId: data.tenantId,
      statusId: data.statusId
    });
  }
}
