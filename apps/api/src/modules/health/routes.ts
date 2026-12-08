import { Router } from "express";
import { BUSINESS_TIME_ZONE } from "@kreegreens/shared";

export const healthRoutes = Router();

healthRoutes.get("/health", (_req, res) => {
  res.json({ ok: true, timeZone: BUSINESS_TIME_ZONE, time: new Date().toISOString() });
});
