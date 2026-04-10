import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { ProductRepository } from "../../repositories/product.repository";

type UpdateProductInput = {
  tenantId: string;
  id: string;
  name?: string;
  codeBar?: string;
  price?: number;
  quantity?: number;
  imageUrls?: string[];
};

export class UpdateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async handler(input: UpdateProductInput): Promise<ProductMongoEntity> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const currentProduct = await this.productRepository.findByIdAndTenant(input.id, input.tenantId);

    if (!currentProduct) {
      throw new Error("Product not found");
    }

    const updatedProduct: ProductMongoEntity = {
      ...currentProduct,
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.codeBar !== undefined ? { codeBar: input.codeBar } : {}),
      ...(input.price !== undefined ? { price: input.price } : {}),
      ...(input.quantity !== undefined ? { quantity: input.quantity } : {}),
      ...(input.imageUrls !== undefined ? { imageUrls: input.imageUrls } : {})
    };

    const { id, tenantId, ...rest } = updatedProduct;

    await this.productRepository.update(input.id, input.tenantId, rest);

    const response = await this.productRepository.findByIdAndTenant(input.id, input.tenantId);

    if (!response) {
      throw new Error("Product not found after update");
    }

    return response;
  }
}
