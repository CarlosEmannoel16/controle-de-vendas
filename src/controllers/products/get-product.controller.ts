import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import {
  GetProductResponse,
  GetProductUseCase
} from "../../use-cases/products/get-product.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

type GetProductParams = {
  id: string;
};

export class GetProductController implements Controller {
  constructor(private readonly getProductUseCase: GetProductUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const product = await this.getProductUseCase.handler({
        tenantId: request.tenantId as string,
        id: request.params.id as string
      });

      if (!product) {
        return response.status(404).json({ error: "Product not found" });
      }

      return response.status(200).json({ data: product });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
