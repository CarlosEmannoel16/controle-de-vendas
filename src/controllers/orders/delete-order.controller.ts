import { DeleteOrderUseCase } from "../../use-cases/orders/delete-order.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class DeleteOrderController implements Controller {
  constructor(private readonly deleteOrderUseCase: DeleteOrderUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const id = request.params.id as string;
      const tenantId = request.tenantId as string;
      await this.deleteOrderUseCase.execute(id, tenantId);
      return response.status(204).send();
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
