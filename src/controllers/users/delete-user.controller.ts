import { DeleteUserUseCase } from "../../use-cases/users/delete-user.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class DeleteUserController implements Controller {
  constructor(private readonly deleteUserUseCase: DeleteUserUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      await this.deleteUserUseCase.handler({
        tenantId: request.tenantId as string,
        id: request.params.id as string
      });

      return response.status(204).send();
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
