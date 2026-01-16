import { getAccessToken } from "@/api/token";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

export type RecommendCandidatesFilters = {
  limit: number;
  includeApplied: boolean;
  stages?: string[];
  minSkillCoverage?: number;
  excludeUserIds: number[];
  requireResumeParsing: boolean;
};

export type RecommendCandidateAIItem = {
  userId: number;
  score?: number; // tùy model trả 0-1 hay 0-100
  reasons?: string[];
  matchedSkills?: string[];
};

function safeJsonParse(text: string): unknown {
  const cleaned = text
    .replace(/^\s*```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

/**
 * Backend hiện tại trả về STRING (LLM content), nên hàm này parse string -> JSON.
 * Nếu parse lỗi, trả về { rawText } để FE vẫn hiển thị được.
 */
export async function recommendCandidatesNoAI(
  jobId: number,
  filters: RecommendCandidatesFilters
): Promise<{ items?: RecommendCandidateAIItem[]; rawText?: string }> {
  const token = getAccessToken();

  const res = await fetch(
    `${API_BASE}/jobs/${jobId}/recommend-candidates/no-ai`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // vì endpoint dùng JwtAccessGuard
      },
      credentials: "include",
      body: JSON.stringify(filters),
    }
  );

  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Recommend failed: ${res.status} ${res.statusText} ${t}`);
  }

  // ⚠️ backend đang return raw string
  const raw = (await res.json()) as string | unknown;

  // tùy backend framework có thể trả string qua json => typeof raw === 'string'
  const text = typeof raw === "string" ? raw : JSON.stringify(raw);

  try {
    const parsed = safeJsonParse(text);

    // Bạn đang yêu cầu output fields: userId, score, reasons, matchedSkills
    // Nên thường parsed sẽ là array các item
    if (Array.isArray(parsed)) {
      return { items: parsed as RecommendCandidateAIItem[] };
    }
    // hoặc object { items: [...] }
    if (
      parsed &&
      typeof parsed === "object" &&
      Array.isArray((parsed as any).items)
    ) {
      return { items: (parsed as any).items as RecommendCandidateAIItem[] };
    }

    return { rawText: text };
  } catch {
    return { rawText: text };
  }
}
