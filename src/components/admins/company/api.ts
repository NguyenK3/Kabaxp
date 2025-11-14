export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok)
    throw new Error(`${res.status} ${res.statusText} - ${await res.text()}`);
  return res.status === 204
    ? (undefined as unknown as T)
    : ((await res.json()) as T);
}
