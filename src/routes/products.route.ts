import { Router } from "express";
import {
  AddProductImagesController,
  CreateProductController,
  DeleteProductController,
  GetProductController,
  ListProductsController,
  UpdateProductController
} from "../controllers";
import { GetProductByBarcodeController } from "../controllers/products/get-product-by-barcode.controller";
import { ProductRepository } from "../repositories";
import {
  AddProductImagesUseCase,
  CreateProductUseCase,
  DeleteProductUseCase,
  GetProductUseCase,
  ListProductsUseCase,
  UpdateProductUseCase
} from "../use-cases/products";
import { GetProductByBarcodeUseCase } from "../use-cases/products/get-product-by-barcode.usecase";
import { adaptExpressRoute } from "./adapters/express-route.adapter";
import { upload } from "./multer";

const productRepository = new ProductRepository();
const getProductByBarcodeController = new GetProductByBarcodeController(
  new GetProductByBarcodeUseCase(productRepository)
);

const createProductController = new CreateProductController(
  new CreateProductUseCase(productRepository)
);
const addProductImagesController = new AddProductImagesController(
  new AddProductImagesUseCase(productRepository)
);
const getProductController = new GetProductController(new GetProductUseCase(productRepository));
const listProductsController = new ListProductsController(
  new ListProductsUseCase(productRepository)
);
const updateProductController = new UpdateProductController(
  new UpdateProductUseCase(productRepository)
);
const deleteProductController = new DeleteProductController(
  new DeleteProductUseCase(productRepository)
);

export const productsRouter = Router();

productsRouter.post(
  "/products",
  upload.array("images", 5),
  adaptExpressRoute(createProductController)
);
productsRouter.post(
  "/products/:id/images",
  upload.array("images", 5),
  adaptExpressRoute(addProductImagesController)
);
productsRouter.get("/products", adaptExpressRoute(listProductsController));
productsRouter.get("/products/:id", adaptExpressRoute(getProductController));
productsRouter.get("/products/barcode/:barcode", adaptExpressRoute(getProductByBarcodeController));
productsRouter.put(
  "/products/:id",
  upload.array("images", 5),
  adaptExpressRoute(updateProductController)
);
productsRouter.delete("/products/:id", adaptExpressRoute(deleteProductController));
