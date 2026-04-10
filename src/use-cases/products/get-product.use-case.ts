import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { ProductRepository } from "../../repositories/product.repository";

type GetProductInput = {
  tenantId: string;
  id: string;
};

export type GetProductResponse = {
  id: string;
  name: string;
  codeBar: string;
  price: number;
  quantity: number;
  imageUrls: string[];
  createdAt: Date;
};

export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async handler(input: GetProductInput): Promise<GetProductResponse | null> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const response = await this.productRepository.findByIdAndTenant(input.id, input.tenantId);

    if (!response) {
      console.error(`Product with id ${input.id} not found for tenant ${input.tenantId}`);
      throw new Error("Product not found");
    }
    return {
      id: response?.id.toString() || "",
      name: response?.name || "",
      codeBar: response?.codeBar || "",
      price: response?.price || 0,
      quantity: response?.quantity || 0,
      imageUrls: response?.imageUrls || [],
      createdAt: response?.createdAt || new Date()
    };
  }
}
