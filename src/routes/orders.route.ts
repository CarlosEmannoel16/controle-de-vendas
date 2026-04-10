import { Router } from "express";
import {
  CreateOrderController,
  DeleteOrderController,
  GetOrderController,
  ListOrdersController,
  UpdateOrderController,
  ListOrdersByCustomerController
} from "../controllers";
import {
  CustomerRepository,
  OrderRepository,
  OrderStatusRepository,
  ProductRepository
} from "../repositories";
import {
  CreateOrderUseCase,
  DeleteOrderUseCase,
  GetOrderUseCase,
  ListOrdersUseCase,
  UpdateOrderUseCase,
  ListOrdersByCustomerUseCase
} from "../use-cases/orders/index";
import { adaptExpressRoute } from "./adapters/express-route.adapter";

const orderRepository = new OrderRepository();
const customerRepository = new CustomerRepository();
const productRepository = new ProductRepository();
const orderStatusRepository = new OrderStatusRepository();

const createOrderController = new CreateOrderController(
  new CreateOrderUseCase(
    orderRepository,
    productRepository,
    customerRepository,
    orderStatusRepository
  )
);
const getOrderController = new GetOrderController(
  new GetOrderUseCase(orderRepository, customerRepository, orderStatusRepository, productRepository)
);
const listOrdersController = new ListOrdersController(new ListOrdersUseCase(orderRepository));
const updateOrderController = new UpdateOrderController(
  new UpdateOrderUseCase(orderRepository, productRepository, customerRepository)
);
const deleteOrderController = new DeleteOrderController(new DeleteOrderUseCase(orderRepository));
const listOrdersByCustomerController = new ListOrdersByCustomerController(
  new ListOrdersByCustomerUseCase(orderRepository)
);

export const ordersRouter = Router();

ordersRouter.post("/orders", adaptExpressRoute(createOrderController));
ordersRouter.get("/orders", adaptExpressRoute(listOrdersController));
ordersRouter.get("/orders/:id", adaptExpressRoute(getOrderController));
ordersRouter.put("/orders/:id", adaptExpressRoute(updateOrderController));
ordersRouter.delete("/orders/:id", adaptExpressRoute(deleteOrderController));
ordersRouter.get("/orders/customer/:customerId", adaptExpressRoute(listOrdersByCustomerController));
