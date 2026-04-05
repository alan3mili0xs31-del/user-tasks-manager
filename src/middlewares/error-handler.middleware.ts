import type {Request, Response, NextFunction} from 'express';
import {ZodError} from 'zod';
import AppException from '../exceptions/app.exception.js';

/**
 * Error handler middleware to handle invalid data comming from client.
 */
export const zodErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: 'Client has provided not valid inputs.',
      errors: error.issues
    });
    return;
  }
  next(error);
}

/**
 * Error handler middleware to handle error related to service errors.
 */
export const customAppErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof AppException) {
    res.status(error.statusCode).json({
      error: error.message
    });
    return;
  }
  next(error);
}

/**
 * Error middleware to handle any error not handled previously.
*/
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log('This is the final handler');
  console.log(error);
  res.status(500).json({
    error: 'Something went wrong, try again later...'
  });
}
