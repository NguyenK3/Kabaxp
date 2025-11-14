/* =============================== TYPES =============================== */

import { Briefcase, Sparkle, UserRoundCheck, Users } from "lucide-react";

export type Currency = "USD" | "VND";
export type JobStatus = "OPEN" | "PAUSED" | "CLOSED";
export type Stage =
  | "APPLIED"
  | "SCREEN"
  | "INTERVIEW"
  | "OFFER"
  | "HIRED"
  | "REJECTED";

export type User = {
  id: number;
  name: string;
  role: "ADMIN" | "RECRUITER" | "HIRING_MANAGER" | "INTERVIEWER";
};
export type Job = {
  id: number;
  title: string;
  department: string;
  location: string;
  salaryFrom?: number | null;
  salaryTo?: number | null;
  currency: Currency;
  status: JobStatus;
  recruiterId?: number | null;
  hiringManagerId?: number | null;
  jdHtml?: string;
  createdAt: string;
  updatedAt: string;
};
export type Candidate = {
  id: number;
  jobId: number;
  name: string;
  email: string;
  avatar?: string;
  source: "jobBoard" | "referral" | "agency" | "other";
  stage: Stage;
  rating: number;
  note?: string;
};
export type Approval = {
  id: number;
  jobId: number;
  approverId: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  comment?: string;
  date?: string;
};
export type TeamMember = {
  userId: number;
  jobId: number;
  role: "RECRUITER" | "HIRING_MANAGER" | "INTERVIEWER";
};

/* ============================== MOCK ============================== */

export const MOCK_NOW = "2025-08-20T09:00:00.000Z";
export const newId = () => Math.floor(Math.random() * 1e9);

export const users: User[] = [
  { id: 1, name: "John Admin", role: "ADMIN" },
  { id: 2, name: "Jane Recruiter", role: "RECRUITER" },
  { id: 3, name: "Helen Hiring", role: "HIRING_MANAGER" },
  { id: 4, name: "Tom Interviewer", role: "INTERVIEWER" },
  { id: 5, name: "Anna Interviewer", role: "INTERVIEWER" },
];

export const initialJobs: Job[] = [
  {
    id: 101,
    title: "Frontend Engineer",
    department: "Engineering",
    location: "Remote",
    salaryFrom: 1800,
    salaryTo: 2600,
    currency: "USD",
    status: "OPEN",
    recruiterId: 2,
    hiringManagerId: 3,
    jdHtml:
      "<h2>About the role</h2><p>Build modern UI with React/Next.js.</p><ul><li>TypeScript</li><li>Tailwind</li></ul>",
    createdAt: MOCK_NOW,
    updatedAt: MOCK_NOW,
  },
  {
    id: 102,
    title: "Backend Engineer",
    department: "Engineering",
    location: "Hanoi",
    salaryFrom: 2000,
    salaryTo: 3000,
    currency: "USD",
    status: "OPEN",
    recruiterId: 2,
    hiringManagerId: 3,
    jdHtml: "<p>Node.js, SQL, Redis.</p>",
    createdAt: MOCK_NOW,
    updatedAt: MOCK_NOW,
  },
  {
    id: 103,
    title: "Product Designer",
    department: "Design",
    location: "HCM",
    salaryFrom: 1700,
    salaryTo: 2400,
    currency: "USD",
    status: "PAUSED",
    recruiterId: 2,
    hiringManagerId: 3,
    jdHtml: "<p>Figma, UX flows, design systems.</p>",
    createdAt: MOCK_NOW,
    updatedAt: MOCK_NOW,
  },
];

export const initialCandidates: Candidate[] = [
  {
    id: 1,
    jobId: 101,
    name: "Alice Candidate",
    email: "alice@mail.com",
    source: "jobBoard",
    stage: "APPLIED",
    rating: 4,
  },
  {
    id: 2,
    jobId: 101,
    name: "Bob Candidate",
    email: "bob@mail.com",
    source: "referral",
    stage: "SCREEN",
    rating: 3,
  },
  {
    id: 3,
    jobId: 101,
    name: "Chris Doe",
    email: "chris@mail.com",
    source: "agency",
    stage: "INTERVIEW",
    rating: 5,
  },
  {
    id: 4,
    jobId: 102,
    name: "Daisy Foo",
    email: "daisy@mail.com",
    source: "jobBoard",
    stage: "APPLIED",
    rating: 2,
  },
  {
    id: 5,
    jobId: 102,
    name: "Evan Bar",
    email: "evan@mail.com",
    source: "other",
    stage: "OFFER",
    rating: 4,
  },
  {
    id: 6,
    jobId: 103,
    name: "Faye Baz",
    email: "faye@mail.com",
    source: "jobBoard",
    stage: "APPLIED",
    rating: 3,
  },
];

export const initialTeam: TeamMember[] = [
  { userId: 2, jobId: 101, role: "RECRUITER" },
  { userId: 3, jobId: 101, role: "HIRING_MANAGER" },
  { userId: 4, jobId: 101, role: "INTERVIEWER" },
  { userId: 2, jobId: 102, role: "RECRUITER" },
  { userId: 3, jobId: 102, role: "HIRING_MANAGER" },
  { userId: 5, jobId: 102, role: "INTERVIEWER" },
];

export const initialApprovals: Approval[] = [
  {
    id: 1,
    jobId: 101,
    approverId: 3,
    status: "APPROVED",
    comment: "Looks good",
    date: "2025-06-10",
  },
  { id: 2, jobId: 101, approverId: 1, status: "PENDING" },
  { id: 3, jobId: 102, approverId: 3, status: "PENDING" },
];

// KPI + Charts
export const kpi = [
  {
    id: "live",
    label: "Jobs live",
    value: 12,
    delta: "+3.1%",
    icon: Briefcase,
  },
  {
    id: "cands",
    label: "New candidates",
    value: 87,
    delta: "+12.4%",
    icon: Users,
  },
  {
    id: "interviews",
    label: "Interviews",
    value: 24,
    delta: "+5.6%",
    icon: UserRoundCheck,
  },
  { id: "offers", label: "Offers", value: 7, delta: "+2.0%", icon: Sparkle },
];

export const performanceDaily = [
  { d: "Mon", apps: 18, screen: 9, iv: 7, offer: 2 },
  { d: "Tue", apps: 22, screen: 12, iv: 8, offer: 2 },
  { d: "Wed", apps: 25, screen: 14, iv: 10, offer: 3 },
  { d: "Thu", apps: 19, screen: 10, iv: 9, offer: 2 },
  { d: "Fri", apps: 30, screen: 16, iv: 12, offer: 4 },
  { d: "Sat", apps: 14, screen: 7, iv: 4, offer: 1 },
  { d: "Sun", apps: 10, screen: 5, iv: 3, offer: 0 },
];

export const sourceBar = [
  { name: "Job Board", count: 120 },
  { name: "Referral", count: 58 },
  { name: "Agency", count: 32 },
  { name: "Other", count: 23 },
];

export const pipelinePie = [
  { name: "Applied", value: 120 },
  { name: "Screen", value: 48 },
  { name: "Interview", value: 32 },
  { name: "Offer", value: 9 },
  { name: "Hired", value: 5 },
];

export const activityFeed = [
  {
    id: 1,
    icon: Briefcase,
    text: "New job opened: Backend Engineer",
    meta: "by Jane • Eng • Hanoi",
  },
  {
    id: 2,
    icon: Users,
    text: "3 candidates referred to Product Designer",
    meta: "by Helen",
  },
  {
    id: 3,
    icon: UserRoundCheck,
    text: "Interview scheduled: Alice → Frontend",
    meta: "Fri 10:00",
  },
  {
    id: 4,
    icon: Sparkle,
    text: "Offer extended: Evan Bar → Backend",
    meta: "Pending approval",
  },
];
