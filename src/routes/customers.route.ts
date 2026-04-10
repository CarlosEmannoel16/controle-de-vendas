import { Router } from "express";
import {
  CreateCustomerController,
  DeleteCustomerController,
  GetCustomerController,
  ListCustomersController,
  UpdateCustomerController
} from "../controllers";
import { CustomerRepository } from "../repositories";
import {
  CreateCustomerUseCase,
  DeleteCustomerUseCase,
  GetCustomerUseCase,
  ListCustomersUseCase,
  UpdateCustomerUseCase
} from "../use-cases/customers";
import { adaptExpressRoute } from "./adapters/express-route.adapter";

const customerRepository = new CustomerRepository();

const createCustomerController = new CreateCustomerController(
  new CreateCustomerUseCase(customerRepository)
);
const getCustomerController = new GetCustomerController(new GetCustomerUseCase(customerRepository));
const listCustomersController = new ListCustomersController(
  new ListCustomersUseCase(customerRepository)
);
const updateCustomerController = new UpdateCustomerController(
  new UpdateCustomerUseCase(customerRepository)
);
const deleteCustomerController = new DeleteCustomerController(
  new DeleteCustomerUseCase(customerRepository)
);

export const customersRouter = Router();

customersRouter.post("/customers", adaptExpressRoute(createCustomerController));
customersRouter.get("/customers", adaptExpressRoute(listCustomersController));
customersRouter.get("/customers/:id", adaptExpressRoute(getCustomerController));
customersRouter.put("/customers/:id", adaptExpressRoute(updateCustomerController));
customersRouter.delete("/customers/:id", adaptExpressRoute(deleteCustomerController));
