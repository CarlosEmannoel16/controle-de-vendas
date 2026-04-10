import { Request, RequestHandler, Response } from "express";
import { Controller } from "../../controllers";

export const adaptExpressRoute = (controller: Controller) => {
  return async (req: Request, res: Response) => {
    return controller.handle(req, res);
  };
};
