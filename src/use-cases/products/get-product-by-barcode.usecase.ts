import { ProductRepository } from "../../repositories/product.repository";

interface GetProductByBarcodeInput {
  barcode: string;
  tenantId: string;
}

export class GetProductByBarcodeUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(input: GetProductByBarcodeInput) {
    console.log(
      `Buscando produto com código de barras ${input.barcode} para tenant ${input.tenantId}`
    );
    if (!input.barcode) {
      throw new Error("Código de barras é obrigatório");
    }

    if (!input.tenantId) {
      throw new Error("TenantId é obrigatório");
    }
    const product = await this.productRepository.findByBarcodeAndTenant(
      input.barcode,
      input.tenantId
    );
    if (!product) {
      console.log(
        `Produto com código de barras ${input.barcode} não encontrado para tenant ${input.tenantId}`
      );
      throw new Error("Produto não encontrado");
    }
    return product;
  }
}
