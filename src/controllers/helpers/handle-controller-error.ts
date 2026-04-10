import { Response } from "express";

export const handleControllerError = <TData>(error: unknown, response: Response) => {
  console.error("Controller error:", error);

  if (error instanceof Error) {
    return response.status(500).json({
      error: "Internal Server Error",
      message: error.message
    });
  }

  return response.status(500).json({
    error: "Internal Server Error",
    message: "An unexpected error occurred"
  });
};
