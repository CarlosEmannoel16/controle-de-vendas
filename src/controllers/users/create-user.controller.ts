import { UserPostgresEntity } from "../../database/entities/postgres/user.postgres.entity";
import { CreateUserUseCase } from "../../use-cases/users/create-user.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class CreateUserController implements Controller {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const user = await this.createUserUseCase.handler({
        ...request.body
      });

      return response.status(201).json({ data: user });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
