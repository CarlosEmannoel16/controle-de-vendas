import { DeleteOrderStatusUseCase } from "../../use-cases/order-status";
import { Controller } from "../contracts/controller.interface";

export class DeleteOrderStatusController implements Controller {
  constructor(private readonly useCase: DeleteOrderStatusUseCase) {}

  async handle(request: any) {
    const { tenantId, params } = request;
    await this.useCase.execute({ id: params.id, tenantId });
    return { statusCode: 204 };
  }
}
