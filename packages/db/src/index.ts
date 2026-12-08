// Prisma client for the API only. Web, admin and mobile never import this package.
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

export const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
export * from "./generated/prisma/client.js";
