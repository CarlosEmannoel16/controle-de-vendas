import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { GetUserUseCase } from "../../use-cases/users/get-user.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class GetUserController implements Controller {
  constructor(private readonly getUserUseCase: GetUserUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const user = await this.getUserUseCase.handler({
        tenantId: request.tenantId as string,
        id: request.params.id as string
      });

      if (!user) return response.status(404).json({ message: "User not found" });

      return response.status(200).json({ data: user });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
