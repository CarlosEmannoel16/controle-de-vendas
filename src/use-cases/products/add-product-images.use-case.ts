import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { ProductRepository } from "../../repositories/product.repository";

type AddProductImagesInput = {
  tenantId: string;
  productId: string;
  imageUrls: string[];
};

export class AddProductImagesUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async handler(input: AddProductImagesInput): Promise<ProductMongoEntity> {
    if (!input.tenantId?.trim()) {
      throw new Error("tenantId is required");
    }

    if (!input.imageUrls?.length) {
      throw new Error("At least one image is required");
    }

    const currentProduct = await this.productRepository.findByIdAndTenant(
      input.productId,
      input.tenantId
    );

    if (!currentProduct) {
      throw new Error("Product not found");
    }

    const mergedImageUrls = [...(currentProduct.imageUrls ?? []), ...input.imageUrls];

    await this.productRepository.update(input.productId, input.tenantId, {
      imageUrls: mergedImageUrls
    });

    const updatedProduct = await this.productRepository.findByIdAndTenant(
      input.productId,
      input.tenantId
    );

    if (!updatedProduct) {
      throw new Error("Product not found after update");
    }

    return updatedProduct;
  }
}
