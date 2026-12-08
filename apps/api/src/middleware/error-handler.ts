import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

// Express 5 passes errors from async handlers here without wrappers.
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json({ error: "VALIDATION_ERROR", issues: err.issues });
    return;
  }
  req.log?.error(err);
  res.status(500).json({ error: "INTERNAL_ERROR" });
};
