import type { ErrorResponse, GenericResponse } from "@/types/auth";
import { getAuthToken } from "@/lib/auth";
import { getTenantId } from "@/lib/tenant";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8080/api";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function normalizePath(path: string): string {
  return path.startsWith("/") ? path : `/${path}`;
}

function buildUrl(path: string): string {
  return API_BASE + normalizePath(path);
}

async function parseBody(response: Response): Promise<unknown> {
  const raw = await response.text();
  if (!raw) return null;
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }
  return raw;
}

function extractErrorMessage(status: number, data: unknown): string {
  if (typeof data === "string" && data.trim()) return data;
  if (data && typeof data === "object") {
    const g = data as GenericResponse<unknown>;
    if (typeof g.message === "string" && g.message) return g.message;
    const e = data as ErrorResponse;
    if (typeof e.message === "string" && e.message) return e.message;
  }
  if (status === 401) return "Invalid email or password.";
  // Use server message when present (403 covers tenant access, subscriptions, etc.)
  if (status === 409) return "An account with this email or username already exists.";
  if (status === 429) return "Too many requests. Please try again later.";
  return "Something went wrong. Please try again.";
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = buildUrl(path);
  const headers = new Headers(options.headers);
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  if (options.body !== undefined && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const token = getAuthToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const tenantId = getTenantId();
  if (tenantId != null && !headers.has("X-Tenant-Id")) {
    headers.set("X-Tenant-Id", String(tenantId));
  }

  const res = await fetch(url, { ...options, headers });
  const data = await parseBody(res);

  if (!res.ok) {
    throw new ApiError(res.status, extractErrorMessage(res.status, data), data);
  }

  return data as T;
}

/** GET that may return plain text (e.g. verify email). */
export async function apiGetText(path: string): Promise<string> {
  const url = buildUrl(path);
  const res = await fetch(url, { method: "GET", headers: { Accept: "*/*" } });
  const text = await res.text();
  if (!res.ok) {
    throw new ApiError(res.status, text || res.statusText, text);
  }
  return text;
}

export function getApiBase(): string {
  return API_BASE;
}
