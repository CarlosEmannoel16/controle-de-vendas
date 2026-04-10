import { GetProductByBarcodeUseCase } from "../../use-cases/products/get-product-by-barcode.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class GetProductByBarcodeController implements Controller {
  constructor(private readonly getProductByBarcodeUseCase: GetProductByBarcodeUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const tenantId = request.tenantId as string;
      const barcode = request.params.barCode as string;

      const product = await this.getProductByBarcodeUseCase.execute({ barcode, tenantId });
      if (!product) {
        return response.status(404).json({ error: "Product not found" });
      }
      return response.status(200).json({ data: product });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
