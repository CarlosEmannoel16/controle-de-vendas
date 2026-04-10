import { GetOrderStatusUseCase } from "../../use-cases/order-status";
import { Controller } from "../contracts/controller.interface";

export class GetOrderStatusController implements Controller {
  constructor(private readonly useCase: GetOrderStatusUseCase) {}

  async handle(request: any) {
    const { tenantId, params } = request;
    const result = await this.useCase.execute({ id: params.id, tenantId });
    return { statusCode: 200, body: result };
  }
}
