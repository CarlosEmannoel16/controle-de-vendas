import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { UpdateProductUseCase } from "../../use-cases/products/update-product.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class UpdateProductController implements Controller {
  constructor(private readonly updateProductUseCase: UpdateProductUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      let imageUrls = request.body.imageUrls || [];
      console.log("Request body in controller:", request);
      if (request.files && Array.isArray(request.files)) {
        console.log("Files received in controller:", request.files);
        imageUrls = request.files.map((file) => `/uploads/${file.filename}`);
      }
      const product = await this.updateProductUseCase.handler({
        tenantId: request.tenantId,
        id: request.params.id,
        ...request.body,
        imageUrls
      });
      return response.status(200).json({ data: product });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
