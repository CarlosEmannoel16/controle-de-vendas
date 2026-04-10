import { Router } from "express";
import {
  CreateUserController,
  DeleteUserController,
  GetUserController,
  ListUsersController,
  UpdateUserController
} from "../controllers";
import { OrderStatusRepository, UserRepository } from "../repositories";
import {
  CreateUserUseCase,
  DeleteUserUseCase,
  GetUserUseCase,
  ListUsersUseCase,
  UpdateUserUseCase
} from "../use-cases/users";
import { adaptExpressRoute } from "./adapters/express-route.adapter";

const userRepository = new UserRepository();
const orderStatusRepository = new OrderStatusRepository();

const createUserController = new CreateUserController(
  new CreateUserUseCase(userRepository, orderStatusRepository)
);
const getUserController = new GetUserController(new GetUserUseCase(userRepository));
const listUsersController = new ListUsersController(new ListUsersUseCase(userRepository));
const updateUserController = new UpdateUserController(new UpdateUserUseCase(userRepository));
const deleteUserController = new DeleteUserController(new DeleteUserUseCase(userRepository));

export const usersRouter = Router();

usersRouter.post("/users", adaptExpressRoute(createUserController));
usersRouter.get("/users", adaptExpressRoute(listUsersController));
usersRouter.get("/users/:id", adaptExpressRoute(getUserController));
usersRouter.put("/users/:id", adaptExpressRoute(updateUserController));
usersRouter.delete("/users/:id", adaptExpressRoute(deleteUserController));
