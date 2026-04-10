import { ProductRepository } from "../../repositories/product.repository";

type DeleteProductInput = {
  tenantId: string;
  id: string;
};

export class DeleteProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async handler(input: DeleteProductInput): Promise<void> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    const currentProduct = await this.productRepository.findByIdAndTenant(input.id, input.tenantId);

    if (!currentProduct) {
      throw new Error("Product not found");
    }

    await this.productRepository.deleteByIdAndTenant(input.id, input.tenantId);
  }
}
