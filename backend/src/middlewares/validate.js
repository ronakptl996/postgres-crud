import { ApiError } from "../utils/ApiError.js";

/**
 * Validates req.body, req.params, and/or req.query using Zod schemas.
 * Parsed results are stored in req.validated (safe for Express 5 read-only req.query).
 */
export function validate(schemas) {
  return (req, _res, next) => {
    const validated = {};
    const errors = [];

    for (const part of ["params", "query", "body"]) {
      const schema = schemas[part];
      if (!schema) continue;

      const result = schema.safeParse(req[part]);
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push({
            location: part,
            field: issue.path.join(".") || part,
            message: issue.message,
          });
        }
      } else {
        validated[part] = result.data;
      }
    }

    if (errors.length > 0) {
      return next(ApiError.badRequest("Validation failed", errors));
    }

    req.validated = { ...(req.validated || {}), ...validated };
    return next();
  };
}
