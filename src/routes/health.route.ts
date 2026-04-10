import { Router } from "express";
import { getHealthMessage } from "../utils/health";

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  res.status(200).json({ message: getHealthMessage() });
});
