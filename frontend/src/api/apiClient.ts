import type { ApiFieldError, ApiResponse } from "../features/tasks/types";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly errors: ApiFieldError[] | null;

  constructor(message: string, status: number, errors: ApiFieldError[] | null = null) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest<TData, TMeta = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<TData, TMeta>> {
  const url = `${API_BASE_URL}${endpoint}`;
  const config: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  };

  let response: Response;
  try {
    response = await fetch(url, config);
  } catch {
    throw new ApiClientError(
      "Unable to reach the server. Please make sure the backend is running.",
      0
    );
  }

  let payload: ApiResponse<TData, TMeta> | null = null;
  try {
    payload = (await response.json()) as ApiResponse<TData, TMeta>;
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    const message = payload?.message || `Request failed (${response.status})`;
    throw new ApiClientError(message, response.status, payload?.errors || null);
  }

  if (!payload) {
    throw new ApiClientError("Server returned an empty response.", response.status);
  }

  return payload;
}
