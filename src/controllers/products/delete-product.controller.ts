import { DeleteProductUseCase } from "../../use-cases/products/delete-product.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class DeleteProductController implements Controller {
  constructor(private readonly deleteProductUseCase: DeleteProductUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const tenantId = request.tenantId as string;
      const productId = request.params.id as string;

      await this.deleteProductUseCase.handler({
        tenantId,
        id: productId
      });

      return response.status(204).send();
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
