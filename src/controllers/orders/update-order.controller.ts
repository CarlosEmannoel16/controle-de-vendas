import { UpdateOrderUseCase } from "../../use-cases/orders/update-order.usecase";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class UpdateOrderController implements Controller {
  constructor(private readonly updateOrderUseCase: UpdateOrderUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const { id, ...rest } = request.body;
      const data =
        id && typeof id !== "string" && "toHexString" in id
          ? { ...rest, id: id.toHexString() }
          : { ...rest, id };

      const order = await this.updateOrderUseCase.execute(
        request.params.id as string,
        request.tenantId as string,
        data
      );
      return response.status(200).json({ data: order });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
