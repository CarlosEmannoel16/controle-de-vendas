import { UpdateOrderStatusUseCase } from "../../use-cases/order-status";
import { Controller } from "../contracts/controller.interface";

export class UpdateOrderStatusController implements Controller {
  constructor(private readonly useCase: UpdateOrderStatusUseCase) {}

  async handle(request: any) {
    const { tenantId, params, body } = request;
    const result = await this.useCase.execute({ id: params.id, tenantId, ...body });
    return { statusCode: 200, body: result };
  }
}
