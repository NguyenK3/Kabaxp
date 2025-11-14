// lib/types.ts
export type ID = number;

export enum StageType {
  SCREENING = "SCREENING",
  TECH = "TECH",
  HR = "HR",
  MANAGER = "MANAGER",
  LOOP = "LOOP",
  BAR_RAISING = "BAR_RAISING",
}

export enum InterviewStatus {
  PLANNING = "PLANNING",
  SCHEDULED = "SCHEDULED",
  COMPLETED = "COMPLETED",
  NO_SHOW = "NO_SHOW",
  CANCELLED = "CANCELLED",
  RESCHEDULED = "RESCHEDULED",
}

export enum LocationType {
  ONSITE = "ONSITE",
  REMOTE = "REMOTE",
}

export enum MeetingProvider {
  GOOGLE_MEET = "GOOGLE_MEET",
  TEAMS = "TEAMS",
  ZOOM = "ZOOM",
  OTHER = "OTHER",
}

export enum PanelRole {
  LEAD = "LEAD",
  SCRIBE = "SCRIBE",
  OBSERVER = "OBSERVER",
}

export enum Decision {
  STRONG_YES = "STRONG_YES",
  YES = "YES",
  LEANING_NO = "LEANING_NO",
  NO = "NO",
  STRONG_NO = "STRONG_NO",
}

export type Interview = {
  id: ID;
  applicationId: ID;
  jobPostId?: ID | null;
  stageType: StageType;
  roundIndex: number;
  status: InterviewStatus;
  scheduledStart?: string | null;
  scheduledEnd?: string | null;
  timezone?: string | null;
  locationType: LocationType;
  locationAddress?: string | null;
  meetingProvider?: MeetingProvider | null;
  meetingLink?: string | null;
  kitSnapshotJson?: unknown;
};

export type CreateInterviewDto = {
  applicationId: ID;
  jobPostId?: ID;
  stageType: StageType;
  roundIndex?: number;
  durationMin?: number;
  timezone: string;
  locationType: LocationType;
  locationAddress?: string;
  anonymize?: boolean;
  rubricTemplateId?: ID;
  questionBankId?: ID;
  panel: { interviewerId: ID; role: PanelRole; required: boolean }[];
  desiredStart?: string;
};

export type ScheduleInterviewDto = {
  scheduledStart: string;
  scheduledEnd: string;
  provider: MeetingProvider;
  createCalendarEvent: boolean;
};

export type SubmitFeedbackDto = {
  overall: number;
  ratings?: Record<string, number>;
  reasons?: string;
  recommendation: Decision;
  submit?: boolean;
};

export type NoteDto = {
  content: string;
  atSecond?: number;
  visibility?: "INTERNAL" | "TEAM";
};

export type ListQuery = {
  applicationId?: ID;
  jobPostId?: ID;
  stage?: StageType;
  status?: InterviewStatus[];
  page?: number;
  pageSize?: number;
};
