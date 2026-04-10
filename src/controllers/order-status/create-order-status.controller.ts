import { Request, Response } from "express";
import { CreateOrderStatusUseCase } from "../../use-cases/order-status";
import { Controller } from "../contracts/controller.interface";

export class CreateOrderStatusController implements Controller {
  constructor(private readonly useCase: CreateOrderStatusUseCase) {}
  async handle(request: Request, response?: Response): Promise<any> {
    const tenantId = request.tenantId as string;
    const result = await this.useCase.execute({
      color: request.body.color,
      name: request.body.name,
      tenantId
    });
    return { statusCode: 201, body: result };
  }
}
