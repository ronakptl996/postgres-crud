import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { type Prisma, PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL || "",
});
const prisma = new PrismaClient({ adapter });

const sampleTasks: Prisma.TaskCreateManyInput[] = [
  {
    title: "Design PostgreSQL schema with Prisma",
    description: "Define models, enums, indexes, and timestamps for the CRUD app.",
    status: "COMPLETED",
    priority: "HIGH",
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Build modular Express API",
    description: "Organize routes, controllers, services, and Zod validation into feature modules.",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Connect React frontend to REST API",
    description: "Use a reusable API client and custom hooks for clean state management.",
    status: "PENDING",
    priority: "MEDIUM",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Test search, filters, and edge cases",
    description: "Verify empty states, validation errors, delete confirmation, and pagination.",
    status: "PENDING",
    priority: "LOW",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
];

async function seed(): Promise<void> {
  const existingCount = await prisma.task.count();

  if (existingCount > 0) {
    console.log(`Database already has ${existingCount} task(s). Skipping seed.`);
    return;
  }

  await prisma.task.createMany({ data: sampleTasks });
  console.log(`Seeded ${sampleTasks.length} sample tasks.`);
}

seed()
  .catch((error: unknown) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
