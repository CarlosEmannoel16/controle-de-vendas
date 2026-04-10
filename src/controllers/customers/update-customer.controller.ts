import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { UpdateCustomerUseCase } from "../../use-cases/customers/update-customer.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class UpdateCustomerController implements Controller {
  constructor(private readonly updateCustomerUseCase: UpdateCustomerUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const customer = await this.updateCustomerUseCase.handler({
        tenantId: request.tenantId,
        id: request.params.id,
        ...request.body
      });

      return response.status(200).json({ data: customer });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
