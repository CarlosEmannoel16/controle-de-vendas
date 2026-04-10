import { CustomerMongoEntity } from "../../database/entities/mongo/customer.mongo.entity";
import { GetCustomerUseCase } from "../../use-cases/customers/get-customer.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class GetCustomerController implements Controller {
  constructor(private readonly getCustomerUseCase: GetCustomerUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const customer = await this.getCustomerUseCase.handler({
        tenantId: request.tenantId as string,
        id: request.params.id as string
      });
      console.log("@@@@@@@@@@@", customer);
      if (!customer) {
        return response.status(404).json({ error: "Customer not found" });
      }

      return response.status(200).json({ data: customer });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
