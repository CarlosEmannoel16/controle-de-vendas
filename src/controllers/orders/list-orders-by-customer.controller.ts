import { ListOrdersByCustomerUseCase } from "../../use-cases/orders/list-orders-by-customer.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class ListOrdersByCustomerController implements Controller {
  constructor(private readonly listOrdersByCustomerUseCase: ListOrdersByCustomerUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const customerId = request.params.customerId as string;
      const tenantId = request.tenantId as string;
      const orders = await this.listOrdersByCustomerUseCase.execute(customerId, tenantId);
      return response.status(200).json({ data: orders });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
