// Prisma 7 reads its connection settings from here, not from schema.prisma.
// Migrations use the direct connection (DIRECT_URL); the API uses the pooler (DATABASE_URL).
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DIRECT_URL") },
});
