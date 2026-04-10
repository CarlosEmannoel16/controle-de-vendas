import { GetOrderUseCase } from "../../use-cases/orders/get-order.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class GetOrderController implements Controller {
  constructor(private readonly getOrderUseCase: GetOrderUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const id = request.params.id as string;
      const tenantId = request.tenantId as string;

      const order = await this.getOrderUseCase.execute(id, tenantId);
      console.log("Fetched Order:", order);
      if (!order) {
        return response.status(404).json({ error: "Order not found" });
      }
      return response.status(200).json({ data: order });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
