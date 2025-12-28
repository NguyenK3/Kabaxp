import axios from "axios";
import { getAccessToken, isAccessTokenExpired } from "@/api/token";

const apiBase = process.env.NEXT_PUBLIC_API_BASE ?? "";

function authHeaders(): Record<string, string> {
  const t = getAccessToken();
  if (!t || isAccessTokenExpired(t)) return {};
  return { Authorization: `Bearer ${t}` };
}

export async function getJobAlertsEnabled(): Promise<boolean> {
  const res = await axios.get<{ enabled: boolean }>(
    `${apiBase}/me/job-alerts`,
    {
      headers: authHeaders(),
    }
  );
  return res.data.enabled;
}

export async function setJobAlertsEnabled(enabled: boolean): Promise<boolean> {
  const res = await axios.patch<{ enabled: boolean }>(
    `${apiBase}/me/job-alerts`,
    { enabled },
    { headers: authHeaders() }
  );
  return res.data.enabled;
}
