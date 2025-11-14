import {
  CreateInterviewDto,
  Interview,
  ListQuery,
  NoteDto,
  ScheduleInterviewDto,
  SubmitFeedbackDto,
} from "@/components/clients/interview/lib/types";

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:3000";

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

// List
export const listInterviews = (q: ListQuery) =>
  api<Interview[]>(
    `/interview?` +
      new URLSearchParams(
        Object.entries(q).reduce(
          (acc, [k, v]) => {
            if (v === undefined || v === null) return acc;
            if (Array.isArray(v)) acc[k] = v.join(",");
            else acc[k] = String(v);
            return acc;
          },
          {} as Record<string, string>
        )
      )
  );

// Create
export const createInterview = (body: CreateInterviewDto) =>
  api<Interview>(`/interview`, { method: "POST", body: JSON.stringify(body) });

// Schedule
export const scheduleInterview = (id: number, body: ScheduleInterviewDto) =>
  api<Interview>(`/interview/${id}/schedule`, {
    method: "POST",
    body: JSON.stringify(body),
  });

// Notes
export const addNote = (id: number, body: NoteDto) =>
  api(`/interview/${id}/notes`, { method: "POST", body: JSON.stringify(body) });

// Feedback
export const submitFeedback = (id: number, body: SubmitFeedbackDto) =>
  api(`/interview/${id}/feedback`, {
    method: "POST",
    body: JSON.stringify(body),
  });

// Feedback list (visible after submit)
export const listFeedback = (id: number) =>
  api(`/interview/${id}/feedback`, { method: "GET" });

// Consent
export const updateConsent = (id: number, recording: boolean) =>
  api(`/interview/${id}/consent`, {
    method: "POST",
    body: JSON.stringify({ recording }),
  });

// Propose slots
export const proposeSlots = (
  id: number,
  slots: { start: string; end: string }[]
) =>
  api(`/interview/${id}/slots/propose`, {
    method: "POST",
    body: JSON.stringify({ slots }),
  });
