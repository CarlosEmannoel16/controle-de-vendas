import { Router } from "express";

import { OrderStatusRepository } from "../repositories/order-status.repository";

import { adaptExpressRoute } from "./adapters/express-route.adapter";
import {
  CreateOrderStatusController,
  DeleteOrderStatusController,
  GetOrderStatusController,
  ListOrderStatusController,
  UpdateOrderStatusController
} from "../controllers";
import {
  CreateOrderStatusUseCase,
  GetOrderStatusUseCase,
  ListOrderStatusUseCase,
  UpdateOrderStatusUseCase,
  DeleteOrderStatusUseCase
} from "../use-cases/order-status";

const orderStatusRepository = new OrderStatusRepository();

const createOrderStatusController = new CreateOrderStatusController(
  new CreateOrderStatusUseCase(orderStatusRepository)
);
const getOrderStatusController = new GetOrderStatusController(
  new GetOrderStatusUseCase(orderStatusRepository)
);
const listOrderStatusController = new ListOrderStatusController(
  new ListOrderStatusUseCase(orderStatusRepository)
);
const updateOrderStatusController = new UpdateOrderStatusController(
  new UpdateOrderStatusUseCase(orderStatusRepository)
);
const deleteOrderStatusController = new DeleteOrderStatusController(
  new DeleteOrderStatusUseCase(orderStatusRepository)
);

export const orderStatusRouter = Router();

orderStatusRouter.post("/order-status", adaptExpressRoute(createOrderStatusController));
orderStatusRouter.get("/order-status", adaptExpressRoute(listOrderStatusController));
orderStatusRouter.get("/order-status/:id", adaptExpressRoute(getOrderStatusController));
orderStatusRouter.put("/order-status/:id", adaptExpressRoute(updateOrderStatusController));
orderStatusRouter.delete("/order-status/:id", adaptExpressRoute(deleteOrderStatusController));
