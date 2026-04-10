import { Request, Response } from "express";
import { Controller } from "../contracts/controller.interface";
import { handleControllerError } from "../helpers/handle-controller-error";
import { AddProductImagesUseCase } from "../../use-cases/products/add-product-images.use-case";

export class AddProductImagesController implements Controller {
  constructor(private readonly addProductImagesUseCase: AddProductImagesUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const uploadedFiles = request.files && Array.isArray(request.files) ? request.files : [];

      const imageUrls = uploadedFiles.map((file) => `/uploads/${file.filename}`);

      const product = await this.addProductImagesUseCase.handler({
        tenantId: request.tenantId as string,
        productId: request.params.id as string,
        imageUrls
      });

      return response.status(200).json({
        data: product,
        message: "Product images added successfully"
      });
    } catch (error) {
      return handleControllerError(error, response);
    }
  }
}
