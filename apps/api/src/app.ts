import express from "express";
import helmet from "helmet";
import cors from "cors";
import { pinoHttp } from "pino-http";
import { healthRoutes } from "./modules/health/routes.js";
import { errorHandler } from "./middleware/error-handler.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: (process.env.CORS_ORIGINS ?? "http://localhost:3000,http://localhost:3001").split(","),
      credentials: true,
    }),
  );
  app.use(pinoHttp());

  // The Razorpay webhook route (added later) must be mounted HERE with express.raw(),
  // before express.json(), so its signature is checked on the raw body.

  app.use(express.json());

  app.use("/v1", healthRoutes);

  app.use(errorHandler);
  return app;
}
