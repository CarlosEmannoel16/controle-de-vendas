import { CreateCustomerUseCase } from "../../use-cases/customers/create-customer.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class CreateCustomerController implements Controller {
  constructor(private readonly createCustomerUseCase: CreateCustomerUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const customer = await this.createCustomerUseCase.handler({
        tenantId: request.tenantId,
        ...request.body
      });

      return response.status(201).json({ data: customer });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
