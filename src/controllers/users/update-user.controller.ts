import { UpdateUserUseCase } from "../../use-cases/users/update-user.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class UpdateUserController implements Controller {
  constructor(private readonly updateUserUseCase: UpdateUserUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const user = await this.updateUserUseCase.handler({
        tenantId: request.tenantId,
        id: request.params.id,
        ...request.body
      });

      return response.status(200).json({ data: user });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
