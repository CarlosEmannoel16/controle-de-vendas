import { ListOrderStatusUseCase } from "../../use-cases/order-status";
import { Controller } from "../contracts/controller.interface";

export class ListOrderStatusController implements Controller {
  constructor(private readonly useCase: ListOrderStatusUseCase) {}

  async handle(request: any) {
    const { tenantId, query } = request;
    const result = await this.useCase.execute({ tenantId, ...query });
    return { statusCode: 200, body: result };
  }
}
