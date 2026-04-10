import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { ProductRepository } from "../../repositories/product.repository";

type CreateProductInput = {
  tenantId: string;
  productId: string;
  name: string;
  codeBar: string;
  price: number;
  quantity: number;
  imageUrls: string[];
};

export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async handler(input: CreateProductInput): Promise<ProductMongoEntity> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    return this.productRepository.create({
      tenantId: input.tenantId,
      name: input.name,
      codeBar: input.codeBar,
      price: Number(input.price),
      quantity: Number(input.quantity),
      imageUrls: input.imageUrls
    });
  }
}
