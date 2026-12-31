import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { env } from "./env.js";

const globalForPrisma = globalThis as unknown as {
  __prisma?: PrismaClient;
};

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg({
    connectionString: env.databaseUrl,
  });

  return new PrismaClient({
    adapter,
    log: env.isDev ? ["warn", "error"] : ["error"],
  });
}

export const prisma = globalForPrisma.__prisma ?? createPrismaClient();

if (env.isDev) {
  globalForPrisma.__prisma = prisma;
}
