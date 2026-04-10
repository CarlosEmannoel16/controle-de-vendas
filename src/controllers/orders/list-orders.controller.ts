import { ListOrdersUseCase } from "../../use-cases/orders/list-orders.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class ListOrdersController implements Controller {
  constructor(private readonly listOrdersUseCase: ListOrdersUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const tenantId = request.tenantId as string;
      const orders = await this.listOrdersUseCase.execute(tenantId);
      return response.status(200).json({ data: orders });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
