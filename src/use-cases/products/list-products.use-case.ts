import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { ProductRepository } from "../../repositories/product.repository";

type ListProductsInput = {
  tenantId: string;
};

export type ListProductsResponse = {
  id: string;
  name: string;
  codeBar: string;
  price: number;
  quantity: number;
  imageUrls: string[];
  createdAt: Date;
};

export class ListProductsUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async handler(input: ListProductsInput): Promise<ListProductsResponse[]> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const result = await this.productRepository.findAllByTenant(input.tenantId);
    return result.map((product) => ({
      id: String(product.id),
      name: product.name,
      codeBar: product.codeBar,
      price: product.price,
      quantity: product.quantity,
      imageUrls: product.imageUrls,
      createdAt: product.createdAt
    }));
  }
}
