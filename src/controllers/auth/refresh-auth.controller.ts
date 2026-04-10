import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { RefreshAuthUseCase } from "../../use-cases/auth";

export class RefreshAuthController implements Controller {
  constructor(private readonly refreshAuthUseCase: RefreshAuthUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const refreshToken = request.body?.refreshToken;

      if (!refreshToken) {
        return response.status(400).json({ error: "Refresh token is required" });
      }

      const result = await this.refreshAuthUseCase.handler(refreshToken);

      return response.status(200).json({ data: result });
    } catch (error) {
      return response.status(401).json({
        error: error instanceof Error ? error.message : "Failed to refresh token"
      });
    }
  }
}
