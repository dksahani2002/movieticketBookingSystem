import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const message =
    isAppError && err.message
      ? err.message
      : "Something went wrong. Please try again later.";

  const response: Record<string, unknown> = {
    message,
  };
 
  if (process.env.NODE_ENV === "development") {
    response.error = String(err);
    if (err instanceof Error && err.stack) {
      response.stack = err.stack;
    }
  }

  res.status(statusCode).json(response);
}

