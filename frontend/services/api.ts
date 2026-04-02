const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  mobile?: string | null;
  role: "SUPER_ADMIN" | "VENDOR" | "VISITOR";
  isEmailVerified: boolean;
  vendor?: {
    id: string;
    brandName: string;
    slug: string;
    status: string;
  } | null;
}

interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  token?: string | null;
  body?: unknown;
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<ApiEnvelope<T>> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...(options.headers ?? {})
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store"
  });

  const payload = (await response.json()) as ApiEnvelope<T> & { errors?: unknown };

  if (!response.ok) {
    throw new Error(payload.message ?? `API request failed: ${response.status}`);
  }

  return payload;
}

export async function apiFetch<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const payload = await apiRequest<T>(path, options);
  return payload.data;
}

export const apiUrl = API_URL;

