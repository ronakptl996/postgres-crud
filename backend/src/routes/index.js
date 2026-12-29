import { Router } from "express";
import { prisma } from "../config/prisma.js";
import { sendResponse } from "../utils/ApiResponse.js";
import taskRoutes from "../modules/task/task.routes.js";

const router = Router();

router.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return sendResponse(res, {
      message: "API and PostgreSQL database are healthy.",
      data: {
        status: "ok",
        database: "connected",
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    return res.status(503).json({
      success: false,
      message: "Database connection failed.",
      data: {
        status: "error",
        database: "disconnected",
        timestamp: new Date().toISOString(),
      },
    });
  }
});

// Register feature module routes here
router.use("/tasks", taskRoutes);

export default router;
