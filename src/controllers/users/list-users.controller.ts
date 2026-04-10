import { ListUsersUseCase } from "../../use-cases/users/list-users.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class ListUsersController implements Controller {
  constructor(private readonly listUsersUseCase: ListUsersUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const users = await this.listUsersUseCase.handler({
        tenantId: request.tenantId as string
      });

      return response.status(200).json({ data: users });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
