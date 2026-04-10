import { ProductMongoEntity } from "../../database/entities/mongo/product.mongo.entity";
import { CreateProductUseCase } from "../../use-cases/products/create-product.use-case";
import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";

export class CreateProductController implements Controller {
  constructor(private readonly createProductUseCase: CreateProductUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      let imageUrls = request.body.imageUrls || [];
      console.log("FILES DO CONTROLLER", request);
      if (request.files && Array.isArray(request.files)) {
        imageUrls = request.files.map((file: Express.Multer.File) => `/uploads/${file.filename}`);
      }

      console.log("IMAGEURLS  DO CONTROLLER", imageUrls);
      const product = await this.createProductUseCase.handler({
        tenantId: request.tenantId as string,
        ...request.body,
        imageUrls
      });
      return response.status(201).json({
        data: product,
        message: "Product created successfully"
      });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
