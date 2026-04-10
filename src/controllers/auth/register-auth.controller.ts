import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { RegisterAuthUseCase } from "../../use-cases/auth";

export class RegisterAuthController implements Controller {
  constructor(private readonly registerAuthUseCase: RegisterAuthUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const result = await this.registerAuthUseCase.handler({
        name: request.body?.name,
        email: request.body?.email,
        password: request.body?.password,
        ipAddress: request.ip,
        userAgent: request.get("user-agent")
      });

      return response.status(201).json({ data: result });
    } catch (error) {
      if (error instanceof Error && /already in use/i.test(error.message)) {
        return response.status(409).json({ error: error.message });
      }

      return response.status(400).json({
        error: error instanceof Error ? error.message : "Failed to register user"
      });
    }
  }
}
