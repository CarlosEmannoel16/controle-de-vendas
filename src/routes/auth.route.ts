import { Router } from "express";
import { LoginAuthController, RefreshAuthController, RegisterAuthController } from "../controllers";
import { OrderStatusRepository, SessionRepository, UserRepository } from "../repositories";
import { LoginAuthUseCase, RefreshAuthUseCase, RegisterAuthUseCase } from "../use-cases/auth";
import { adaptExpressRoute } from "./adapters/express-route.adapter";

const userRepository = new UserRepository();
const sessionRepository = new SessionRepository();
const orderStatusRepository = new OrderStatusRepository();

const registerAuthController = new RegisterAuthController(
  new RegisterAuthUseCase(userRepository, sessionRepository, orderStatusRepository)
);
const loginAuthController = new LoginAuthController(
  new LoginAuthUseCase(userRepository, sessionRepository)
);
const refreshAuthController = new RefreshAuthController(
  new RefreshAuthUseCase(userRepository, sessionRepository)
);

export const authRouter = Router();

authRouter.post("/auth/register", adaptExpressRoute(registerAuthController));
authRouter.post("/auth/login", adaptExpressRoute(loginAuthController));
authRouter.post("/auth/refresh", adaptExpressRoute(refreshAuthController));
