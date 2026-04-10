import "reflect-metadata";
import express from "express";
import path from "node:path";
import cors from "cors";
import { authMiddleware } from "./middlewares/auth.middleware";
import { customersRouter } from "./routes/customers.route";
import { authRouter } from "./routes/auth.route";
import { healthRouter } from "./routes/health.route";
import { productsRouter } from "./routes/products.route";
import { usersRouter } from "./routes/users.route";
import { orderStatusRouter } from "./routes/order-status.route";
import { ordersRouter } from "./routes/orders.route";
import { checkTenantId } from "./middlewares/checkTenantId";

export const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log("Request received:", req.method, req.url);
  next();
});

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));
app.use("/api/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.use("/api", healthRouter);
app.use("/api", authRouter);
app.use("/api", authMiddleware, checkTenantId, productsRouter);
app.use("/api", authMiddleware, checkTenantId, customersRouter);
app.use("/api", authMiddleware, checkTenantId, usersRouter);
app.use("/api", authMiddleware, checkTenantId, orderStatusRouter);
app.use("/api", authMiddleware, checkTenantId, ordersRouter);
