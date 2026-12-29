import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { env } from "../config/env.js";

function mapPrismaError(err) {
  switch (err.code) {
    case "P2002":
      return {
        statusCode: 409,
        message: "A record with this unique value already exists.",
      };
    case "P2025":
      return {
        statusCode: 404,
        message: "The requested record was not found.",
      };
    case "P2003":
      return {
        statusCode: 400,
        message: "Invalid reference to a related record.",
      };
    default:
      return {
        statusCode: 500,
        message: "A database error occurred.",
      };
  }
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors = err.errors || null;

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const mapped = mapPrismaError(err);
    statusCode = mapped.statusCode;
    message = mapped.message;
  } else if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    errors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON payload.";
  }

  if (statusCode >= 500) {
    console.error("[Server Error]", err);
    if (!env.isDev) {
      message = "Internal server error";
    }
  }

  const response = {
    success: false,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  if (env.isDev && statusCode >= 500) {
    response.stack = err.stack;
  }

  return res.status(statusCode).json(response);
}
