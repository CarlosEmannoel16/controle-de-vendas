import { ListCustomersUseCase } from "../../use-cases/customers/list-customers.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class ListCustomersController implements Controller {
  constructor(private readonly listCustomersUseCase: ListCustomersUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const customers = await this.listCustomersUseCase.handler({
        tenantId: request.tenantId as string
      });

      return response.status(200).json({ data: customers });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
