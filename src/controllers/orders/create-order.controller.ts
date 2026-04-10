import { CreateOrderUseCase } from "../../use-cases/orders/create-order.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class CreateOrderController implements Controller {
  constructor(private readonly createOrderUseCase: CreateOrderUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const order = await this.createOrderUseCase.handler({
        tenantId: request.tenantId as string,
        customerId: request?.body?.customerId,
        items: request.body.items,
        dateOfOrder: request.body.dateOfOrder,
        statusId: request?.body?.statusId
      });
      return response.status(201).json({ data: order });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
