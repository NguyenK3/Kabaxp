import { getAccessToken } from "@/api/token";
import {
  ApplicationStatus,
  ApplicationSummary,
  AssessmentResult,
  Decision,
  Interview,
  InterviewFeedback,
  NoteVisibility,
  ReviewAssessmentPayload,
} from "@/components/admins/interviews/type";
import useSWR from "swr";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";
export const authFetcher = async (url: string, init?: RequestInit) => {
  const token = getAccessToken?.() ?? "";
  console.log(token);
  const headers: HeadersInit = {
    ...(init?.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res = await fetch(url, { credentials: "include", ...init, headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

export const api = {
  get: (url: string) => authFetcher(`${API_BASE}${url}`),
  post: (url: string, body?: any, p0?: { params: { candidateId: number } }) =>
    authFetcher(`${API_BASE}${url}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  patch: (url: string, body?: any) =>
    authFetcher(`${API_BASE}${url}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  delete: (url: string) =>
    authFetcher(`${API_BASE}${url}`, {
      method: "DELETE",
    }),
};

export async function scheduleInterview(
  id: number,
  provider: "GOOGLE_MEET" | "ZOOM" | "TEAMS" | "OTHER",
  startISO: string,
  endISO: string,
  createCalendarEvent: boolean
) {
  await authFetcher(`${API_BASE}/interview/${id}/schedule`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      provider,
      scheduledStart: startISO,
      scheduledEnd: endISO,
      createCalendarEvent,
    }),
  });
}

export async function addInterviewNote(
  id: number,
  content: string,
  visibility: NoteVisibility,
  atSecond?: number
) {
  await authFetcher(`${API_BASE}/interview/${id}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, visibility, atSecond }),
  });
}

export async function toggleConsent(id: number, recording: boolean) {
  await authFetcher(`${API_BASE}/interview/${id}/consent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recording }),
  });
}

export async function proposeSlots(
  id: number,
  slots: { start: string; end: string }[]
) {
  await authFetcher(`${API_BASE}/interview/${id}/slots/propose`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slots }),
  });
}

export async function submitFeedback(
  id: number,
  payload: {
    overall?: number;
    ratings?: Record<string, number>;
    reasons?: string;
    recommendation?: Decision;
    submit?: boolean;
  }
) {
  await authFetcher(`${API_BASE}/interview/${id}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

/* =====================
   Data hooks
===================== */
export function useApplications(page = 1, limit = 50, companyId?: number) {
  const url =
    typeof companyId === "number"
      ? `${API_BASE}/applications/my?page=${page}&limit=${limit}&companyId=${companyId}`
      : null;
  return useSWR<{ items: ApplicationSummary[]; page: number; limit: number }>(
    url,
    authFetcher
  );
}

export function useStatus(jobPostId: number | null) {
  return useSWR<ApplicationStatus>(
    jobPostId ? `${API_BASE}/applications/${jobPostId}/status` : null,
    authFetcher
  );
}

export function useInterviews(jobPostId: number | null) {
  const url = jobPostId
    ? `${API_BASE}/interview?jobPostId=${jobPostId}&page=1&pageSize=20`
    : null;
  return useSWR<Interview[]>(url, authFetcher);
}

export function useFeedbackList(ivId: number | null) {
  const url = ivId ? `${API_BASE}/interview/${ivId}/feedback` : null;
  return useSWR<InterviewFeedback[]>(url, authFetcher);
}

// api.ts

export type CreateAssessmentTestPayload =
  | {
      questionBankId: number;
      rubric: {
        name: string;
        scaleMax?: number;
      };
    }
  | {
      questionBank: {
        name: string;
        questions: {
          text: string;
          competencyKey?: string | null;
          roleTag?: string | null;
        }[];
      };
      rubric: {
        name: string;
        scaleMax?: number;
      };
    };

export async function createAssessmentTest(
  jobPostId: number,
  payload: CreateAssessmentTestPayload
) {
  return authFetcher(`${API_BASE}/applications/${jobPostId}/assessment-test`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

// api.ts

// Reset assessment test cho 1 candidate (admin action)
export async function resetAssessmentTestForCandidate(
  jobPostId: number,
  candidateId: number
) {
  // Backend bạn đặt tên resetAssessmentTestForCandidate,
  // convention đang dùng query userId cho admin view/review
  const url = `/applications/${jobPostId}/assessment-test/reset?userId=${candidateId}`;
  return api.delete(url);
}

export function useResetAssessmentTestForCandidate(
  jobPostId: number,
  candidateId: number
) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await resetAssessmentTestForCandidate(
        jobPostId,
        candidateId
      );
      return data;
    },
    onSuccess: () => {
      // invalidate các query liên quan để UI reload lại
      qc.invalidateQueries({
        queryKey: ["assessmentTest", jobPostId, candidateId],
      });
      qc.invalidateQueries({
        queryKey: ["assessmentResult", jobPostId, candidateId],
      });
      qc.invalidateQueries({
        queryKey: ["assessmentResult", jobPostId, "me"],
      });
    },
  });
}

export function useAssessmentTest(jobPostId?: number | null) {
  return useSWR(
    jobPostId ? `${API_BASE}/applications/${jobPostId}/assessment-test` : null,
    authFetcher
  );
}

export async function startAssessment(
  jobPostId: number,
  questionBankId: number
) {
  return authFetcher(`${API_BASE}/applications/${jobPostId}/assessment-test`, {
    method: "POST",
    body: JSON.stringify({ questionBankId }),
  });
}

// export function useAssessmentResult(jobPostId?: number, candidateId?: number) {
//   return useQuery<AssessmentResult>({
//     queryKey: ["assessmentResult", jobPostId, candidateId],
//     enabled: !!jobPostId && !!candidateId,
//     queryFn: async () => {
//       const url = `/applications/${jobPostId}/assessment-test/result?candidateId=${candidateId}`;
//       // authFetcher trả về JSON; cast về AssessmentResult cho typescript
//       const data = (await api.get(url)) as AssessmentResult;
//       return data;
//     },
//   });
// }

// api.ts
// export function useAssessmentResult(jobPostId?: number, candidateId?: number) {
//   return useQuery<AssessmentResult>({
//     queryKey: ["assessmentResult", jobPostId],
//     enabled: !!jobPostId && !!candidateId,
//     queryFn: async () => {
//       // candidate xem bài của chính mình => KHÔNG truyền userId
//       const url = `/applications/${jobPostId}/assessment-test/result`;
//       return (await api.get(url)) as AssessmentResult;
//     },
//   });
// }

// api.ts
export function useAssessmentResult(jobPostId?: number, candidateId?: number) {
  const isAdminView = typeof candidateId === "number";

  return useQuery<AssessmentResult>({
    queryKey: ["assessmentResult", jobPostId, candidateId ?? "me"],
    enabled: !!jobPostId, // ✅ candidate vẫn fetch được
    queryFn: async () => {
      const url = isAdminView
        ? `/applications/${jobPostId}/assessment-test/result?userId=${candidateId}`
        : `/applications/${jobPostId}/assessment-test/result`; // ✅ candidate: không cần param
      return (await api.get(url)) as AssessmentResult;
    },
  });
}

export function useReviewAssessment(jobPostId: number, candidateId: number) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (body: ReviewAssessmentPayload) => {
      const { data } = await api.post(
        `/applications/${jobPostId}/assessment-test/review?userId=${candidateId}`,
        body,
        { params: { candidateId } }
      );
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["assessmentResult", jobPostId, candidateId],
      });
    },
  });
}
