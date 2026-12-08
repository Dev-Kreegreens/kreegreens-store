// Shared by api, web, admin and mobile: Zod schemas, types and business constants.
// Business rules come from the build plan; the API is the only place that decides them.
import { z } from "zod";

/** All money is integer paise (₹1 = 100 paise). */
export const paise = z.number().int().nonnegative();
export type Paise = z.infer<typeof paise>;

/** Microgreens take 7, 14 or 21 days to grow; seeds, trays and kits have no growing days. */
export const growingDays = z.union([z.literal(7), z.literal(14), z.literal(21)]);
export type GrowingDays = z.infer<typeof growingDays>;

export const orderType = z.enum(["PRODUCTS", "PLAN", "WORKSHOP"]);
export type OrderType = z.infer<typeof orderType>;

export const orderStatus = z.enum([
  "PENDING_PAYMENT",
  "PAID",
  "SOWN",
  "HARVESTED",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
]);
export type OrderStatus = z.infer<typeof orderStatus>;

/** Every date rule is worked out in Salem time, never server time. */
export const BUSINESS_TIME_ZONE = "Asia/Kolkata";
