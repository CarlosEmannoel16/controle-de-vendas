import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { LoginAuthUseCase } from "../../use-cases/auth";

export class LoginAuthController implements Controller {
  constructor(private readonly loginAuthUseCase: LoginAuthUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const result = await this.loginAuthUseCase.handler({
        email: request.body?.email,
        password: request.body?.password,
        ipAddress: request.ip,
        userAgent: request.get("user-agent")
      });

      return response.status(200).json({ data: result });
    } catch {
      return response.status(401).json({ error: "Invalid credentials" });
    }
  }
}
