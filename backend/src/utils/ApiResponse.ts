import type { Response } from "express";

interface ResponseOptions<TData, TMeta> {
  statusCode?: number;
  message?: string;
  data?: TData | null;
  meta?: TMeta | null;
}

export function sendResponse<TData = unknown, TMeta = unknown>(
  res: Response,
  {
    statusCode = 200,
    message = "Success",
    data = null,
    meta = null,
  }: ResponseOptions<TData, TMeta>
): Response {
  const payload: {
    success: boolean;
    message: string;
    data: TData | null;
    meta?: TMeta;
  } = {
    success: statusCode >= 200 && statusCode < 300,
    message,
    data,
  };

  if (meta !== null) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
}
