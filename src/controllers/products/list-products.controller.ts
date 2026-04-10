import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import {
  ListProductsResponse,
  ListProductsUseCase
} from "../../use-cases/products/list-products.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class ListProductsController implements Controller {
  constructor(private readonly listProductsUseCase: ListProductsUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const products = await this.listProductsUseCase.handler({
        tenantId: request.tenantId as string
      });

      return response.status(200).json({ data: products });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
