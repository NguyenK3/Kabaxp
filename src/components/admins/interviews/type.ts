/* =====================
   Types (khớp backend)
===================== */
export type Stage =
  | "applied"
  | "application_review"
  | "screening"
  | "assessment"
  | "interview_tech"
  | "interview_manager"
  | "offer_extended"
  | "offer_accepted"
  | "rejected"
  | "withdrawn";

export const STAGE_ORDER: Record<Stage, number> = {
  applied: 0,
  application_review: 1,
  screening: 2,
  assessment: 3,
  interview_tech: 4,
  interview_manager: 5,
  offer_extended: 6,
  offer_accepted: 7,
  rejected: 8,
  withdrawn: 9,
};

export const STAGE_LABEL: Record<Stage, string> = {
  applied: "Applied",
  application_review: "Application Review",
  screening: "Screening",
  assessment: "Assessment",
  interview_tech: "Tech Interview",
  interview_manager: "Manager Interview",
  offer_extended: "Offer Extended",
  offer_accepted: "Offer Accepted",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

export const STAGE_BADGE: Record<
  Stage,
  { variant: "secondary" | "outline"; className?: string }
> = {
  applied: { variant: "secondary", className: "bg-sky-100 text-sky-800" },
  application_review: {
    variant: "secondary",
    className: "bg-indigo-100 text-indigo-800",
  },
  screening: {
    variant: "secondary",
    className: "bg-emerald-100 text-emerald-800",
  },
  assessment: { variant: "secondary", className: "bg-teal-100 text-teal-800" },
  interview_tech: {
    variant: "secondary",
    className: "bg-amber-100 text-amber-900",
  },
  interview_manager: {
    variant: "secondary",
    className: "bg-orange-100 text-orange-900",
  },
  offer_extended: {
    variant: "secondary",
    className: "bg-violet-100 text-violet-800",
  },
  offer_accepted: {
    variant: "secondary",
    className: "bg-fuchsia-100 text-fuchsia-800",
  },
  rejected: { variant: "secondary", className: "bg-rose-100 text-rose-800" },
  withdrawn: { variant: "secondary", className: "bg-gray-200 text-gray-800" },
};

export type ApplicationSummary = {
  jobPostId: number;
  appliedAt: string;
  resumeLink: string;
  note?: string | null;
  latestStage: Stage;
  latestStageAt: string;
  candidate: {
    id: number;
    displayName: string;
    email: string;
    phoneNumber: string | null;
  } | null;
  job: {
    id: number;
    title: string | null;
    post: {
      id: number;
      status: string | null;
      validUntil: string | null;
    } | null;
    company: { id: number; name: string } | null;
  } | null;
};

export type ApplicationStatus = {
  stages: {
    stage: Stage;
    enteredAt: string;
    exitedAt?: string | null;
    sequence: number;
  }[];
  resume: { linkCV: string; addedDate: string } | null;
  resumeHistory: ResumeHistoryItem[];
  candidate: {
    id: number;
    displayName: string;
    email: string;
    phoneNumber: string | null;
  } | null;
  job: {
    id: number;
    title: string | null;
    type: string | null;
    domain: string | null;
    major: string | null;
    company: { id: number; name: string } | null;
    post: {
      id: number;
      status: string | null;
      validUntil: string | null;
    } | null;
  } | null;
};

/* ==== Interviews (BE) ==== */
export type IvStage =
  | "SCREENING"
  | "TECH"
  | "HR"
  | "MANAGER"
  | "LOOP"
  | "BAR_RAISING"
  | string;
export type IvStatus =
  | "PLANNING"
  | "SCHEDULED"
  | "COMPLETED"
  | "NO_SHOW"
  | "CANCELLED"
  | "RESCHEDULED"
  | string;
export type NoteVisibility = "INTERNAL" | "TEAM";
export type Decision = "STRONG_YES" | "YES" | "LEANING_NO" | "NO" | "STRONG_NO";

export type InterviewAssignment = {
  id: number;
  interviewerId: number;
  role: "LEAD" | "SCRIBE" | "OBSERVER" | string;
  required: boolean;
};

export type Interview = {
  id: number;
  applicationId: number;
  jobPostId: number | null;
  stageType: IvStage;
  status: IvStatus;
  timezone?: string | null;
  scheduledStart?: string | null;
  scheduledEnd?: string | null;
  locationType?: "ONLINE" | "ONSITE" | "HYBRID" | string | null;
  locationAddress?: string | null;
  meetingProvider?: "GOOGLE_MEET" | "ZOOM" | "TEAMS" | "OTHER" | null;
  meetingLink?: string | null;
  calendarEventId?: string | null;
  assignments?: InterviewAssignment[];
  // feedbacks?: InterviewFeedback[] // (BE đã include, FE lấy qua API riêng)
};

export type InterviewFeedback = {
  id: number;
  interviewId: number;
  interviewerId: number;
  overall?: number | null;
  ratingsJson?: unknown;
  reasons?: string | null;
  recommendation?: Decision | null;
  submittedAt?: string | null;
  createdAt?: string;
};

// type.ts – khai báo type nhẹ cho FE
export type AssessmentResult = {
  candidate: {
    id: number;
    displayName: string | null;
    email: string | null;
  } | null;
  job: {
    id: number;
    title: string | null;
  } | null;
  // NEW: kèm theo assessment test + câu hỏi
  assessmentTest?: {
    id: number;
    questionBankId: number;
    rubricTemplateId: number | null;
    jobPostId: number;
    applicationId: number;

    // backend mới trả về
    questions?: { id: number; text: string }[];
    questionMap?: Record<number, string>;
  } | null;
  result: {
    score: number | null; // final score (sau review) nếu có
    autoScore?: number | null; // nếu backend có tính auto
    completedAt: string | null;
    resultData: any; // JSON chi tiết trả lời
  } | null;
};

export type ReviewAssessmentPayload = {
  score: number;
  comment?: string;
};

export type ResumeHistoryItem = {
  id: number;
  url: string;
  downloadUrl?: string | null;
  pathname?: string | null;
  filename?: string | null;
  contentType?: string | null;
  size?: number | null;
  createdAt: string;
};
