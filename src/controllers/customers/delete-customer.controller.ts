import { DeleteCustomerUseCase } from "../../use-cases/customers/delete-customer.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class DeleteCustomerController implements Controller {
  constructor(private readonly deleteCustomerUseCase: DeleteCustomerUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      await this.deleteCustomerUseCase.handler({
        tenantId: request.tenantId as string,
        id: request.params.id as string
      });

      return response.status(204).send();
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
