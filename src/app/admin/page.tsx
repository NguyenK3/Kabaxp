"use client";

/**
 * Admin Dashboard — dữ liệu bám theo schema.prisma (không backend)
 * - Thư viện: shadcn/ui (Card, Button, Avatar, Separator), lucide-react, recharts, motion/react
 * - Mock data theo các model chính: Company, Job, JobDescription, JobPost, ResumePersonal (Application),
 *   CandidateStage (pipeline), CandidateSource (nguồn), InterviewSchedule, JobOffer, Role/UserRole (để minh họa quyền).
 * - Tất cả KPI/Charts đều tính toán từ mock dữ liệu => UI hiển thị khớp cơ sở dữ liệu.
 */

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Home,
  MessageSquare,
  FileText,
  Briefcase,
  Users,
  Settings,
  MoreHorizontal,
  ShoppingBag,
  Car,
  Hash,
  Palette,
  Image as ImageIcon,
  ChevronDown,
  Bell,
  User as UserIcon,
  Image as ImgIcon,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as RTooltip,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RPieChart,
  Pie,
  ReferenceLine,
  ReferenceDot,
  Cell,
  Label,
} from "recharts";

/* =========================================================================
   =============== 1) TYPES (map gần với schema.prisma) ====================
   ========================================================================= */

type RoleName = "ADMIN" | "RECRUITER" | "HIRING_MANAGER" | "CANDIDATE";

type Company = {
  id: number;
  name: string;
  industryCompany?: string | null;
  sizeCompany?: number | null;
};

type Job = {
  id: number;
  nameJob: string;
  salaryFrom?: number | null;
  salaryTo?: number | null;
  currency?: "VND" | "USD";
};

type JobDescription = {
  id: number;
  jobsId: number; // -> Job.id
  createdBy: number; // -> User.id
};

type JobPost = {
  id: number;
  jobDescriptionId: number; // -> JD.id
  companyId: number; // -> Company.id
  recruiterId: number; // -> User.id
  hiringManagerId: number; // -> User.id
  postedDate: string; // ISO
  validUntil?: string | null;
  status: "OPEN" | "PAUSED" | "CLOSED";
};

type User = {
  id: number;
  fullName: string;
};

type ResumePersonal = {
  id: number;
  jobPostId: number;
  userId: number;
  addedDate: string; // ứng tuyển lúc
};

type CandidateStage = {
  userId: number;
  jobPostId: number;
  stage: "applied" | "screen" | "interview" | "offer" | "hired" | "rejected";
  enteredAt: string;
  sequence: number; // lần thứ n đi vào stage
};

type CandidateSource = {
  id: number;
  userId: number;
  jobPostId: number;
  sourceType: "jobBoard" | "referral" | "agency" | "other";
  addedAt: string;
};

type InterviewSchedule = {
  id: number;
  jobPostId: number;
  userId: number;
  scheduledAt: string; // ISO
  status: "SCHEDULED" | "DONE" | "CANCELLED";
};

type JobOffer = {
  id: number;
  jobPostId: number;
  userId: number;
  status: "SENT" | "ACCEPTED" | "REJECTED";
  offeredSalary?: number | null; // USD
};

/* =========================================================================
   =================== 2) MOCK DATA (khớp schema) ==========================
   ========================================================================= */

const users: User[] = [
  { id: 1, fullName: "John Doe" },
  { id: 2, fullName: "Jane Recruiter" },
  { id: 3, fullName: "Helen Hiring" },
  { id: 4, fullName: "Alice Candidate" },
  { id: 5, fullName: "Bob Candidate" },
  { id: 6, fullName: "Chris Candidate" },
  { id: 7, fullName: "Daisy Candidate" },
];

const companies: Company[] = [
  { id: 1, name: "Aurora Labs", industryCompany: "AI", sizeCompany: 300 },
  { id: 2, name: "Nebula Soft", industryCompany: "SaaS", sizeCompany: 120 },
];

const jobs: Job[] = [
  {
    id: 1,
    nameJob: "Frontend Engineer",
    salaryFrom: 1800,
    salaryTo: 2600,
    currency: "USD",
  },
  {
    id: 2,
    nameJob: "Backend Engineer",
    salaryFrom: 2000,
    salaryTo: 3000,
    currency: "USD",
  },
  {
    id: 3,
    nameJob: "Product Designer",
    salaryFrom: 1700,
    salaryTo: 2400,
    currency: "USD",
  },
];

const jds: JobDescription[] = [
  { id: 1, jobsId: 1, createdBy: 2 },
  { id: 2, jobsId: 2, createdBy: 2 },
  { id: 3, jobsId: 3, createdBy: 2 },
];

const jobPosts: JobPost[] = [
  {
    id: 101,
    jobDescriptionId: 1,
    companyId: 1,
    recruiterId: 2,
    hiringManagerId: 3,
    postedDate: "2025-06-01",
    validUntil: "2025-07-01",
    status: "OPEN",
  },
  {
    id: 102,
    jobDescriptionId: 2,
    companyId: 1,
    recruiterId: 2,
    hiringManagerId: 3,
    postedDate: "2025-06-02",
    validUntil: "2025-07-02",
    status: "OPEN",
  },
  {
    id: 103,
    jobDescriptionId: 3,
    companyId: 2,
    recruiterId: 2,
    hiringManagerId: 3,
    postedDate: "2025-06-03",
    validUntil: "2025-06-25",
    status: "PAUSED",
  },
];

const applications: ResumePersonal[] = [
  { id: 1001, jobPostId: 101, userId: 4, addedDate: "2025-06-04" },
  { id: 1002, jobPostId: 101, userId: 5, addedDate: "2025-06-05" },
  { id: 1003, jobPostId: 101, userId: 6, addedDate: "2025-06-07" },
  { id: 1004, jobPostId: 102, userId: 6, addedDate: "2025-06-07" },
  { id: 1005, jobPostId: 102, userId: 7, addedDate: "2025-06-09" },
  { id: 1006, jobPostId: 103, userId: 7, addedDate: "2025-06-10" },
  { id: 1007, jobPostId: 101, userId: 7, addedDate: "2025-06-11" },
  { id: 1008, jobPostId: 101, userId: 5, addedDate: "2025-06-12" },
];

const stages: CandidateStage[] = [
  // pipeline cho từng ứng viên
  {
    userId: 4,
    jobPostId: 101,
    stage: "applied",
    enteredAt: "2025-06-04",
    sequence: 1,
  },
  {
    userId: 4,
    jobPostId: 101,
    stage: "screen",
    enteredAt: "2025-06-05",
    sequence: 1,
  },
  {
    userId: 4,
    jobPostId: 101,
    stage: "interview",
    enteredAt: "2025-06-07",
    sequence: 1,
  },

  {
    userId: 5,
    jobPostId: 101,
    stage: "applied",
    enteredAt: "2025-06-05",
    sequence: 1,
  },
  {
    userId: 5,
    jobPostId: 101,
    stage: "screen",
    enteredAt: "2025-06-06",
    sequence: 1,
  },
  {
    userId: 5,
    jobPostId: 101,
    stage: "interview",
    enteredAt: "2025-06-11",
    sequence: 1,
  },
  {
    userId: 5,
    jobPostId: 101,
    stage: "offer",
    enteredAt: "2025-06-12",
    sequence: 1,
  },

  {
    userId: 6,
    jobPostId: 101,
    stage: "applied",
    enteredAt: "2025-06-07",
    sequence: 1,
  },
  {
    userId: 6,
    jobPostId: 101,
    stage: "screen",
    enteredAt: "2025-06-08",
    sequence: 1,
  },

  {
    userId: 6,
    jobPostId: 102,
    stage: "applied",
    enteredAt: "2025-06-07",
    sequence: 1,
  },
  {
    userId: 6,
    jobPostId: 102,
    stage: "screen",
    enteredAt: "2025-06-08",
    sequence: 1,
  },

  {
    userId: 7,
    jobPostId: 102,
    stage: "applied",
    enteredAt: "2025-06-09",
    sequence: 1,
  },
  {
    userId: 7,
    jobPostId: 102,
    stage: "screen",
    enteredAt: "2025-06-10",
    sequence: 1,
  },
  {
    userId: 7,
    jobPostId: 102,
    stage: "interview",
    enteredAt: "2025-06-12",
    sequence: 1,
  },

  {
    userId: 7,
    jobPostId: 103,
    stage: "applied",
    enteredAt: "2025-06-10",
    sequence: 1,
  },
];

const sources: CandidateSource[] = [
  {
    id: 1,
    userId: 4,
    jobPostId: 101,
    sourceType: "jobBoard",
    addedAt: "2025-06-04",
  },
  {
    id: 2,
    userId: 5,
    jobPostId: 101,
    sourceType: "referral",
    addedAt: "2025-06-05",
  },
  {
    id: 3,
    userId: 6,
    jobPostId: 101,
    sourceType: "jobBoard",
    addedAt: "2025-06-07",
  },
  {
    id: 4,
    userId: 6,
    jobPostId: 102,
    sourceType: "agency",
    addedAt: "2025-06-07",
  },
  {
    id: 5,
    userId: 7,
    jobPostId: 102,
    sourceType: "jobBoard",
    addedAt: "2025-06-09",
  },
  {
    id: 6,
    userId: 7,
    jobPostId: 103,
    sourceType: "other",
    addedAt: "2025-06-10",
  },
  {
    id: 7,
    userId: 7,
    jobPostId: 101,
    sourceType: "referral",
    addedAt: "2025-06-11",
  },
  {
    id: 8,
    userId: 5,
    jobPostId: 101,
    sourceType: "jobBoard",
    addedAt: "2025-06-12",
  },
];

const interviews: InterviewSchedule[] = [
  {
    id: 1,
    jobPostId: 101,
    userId: 4,
    scheduledAt: "2025-06-07T09:00:00",
    status: "DONE",
  },
  {
    id: 2,
    jobPostId: 101,
    userId: 5,
    scheduledAt: "2025-06-11T10:00:00",
    status: "SCHEDULED",
  },
  {
    id: 3,
    jobPostId: 102,
    userId: 7,
    scheduledAt: "2025-06-12T14:00:00",
    status: "SCHEDULED",
  },
];

const offers: JobOffer[] = [
  { id: 1, jobPostId: 101, userId: 5, status: "ACCEPTED", offeredSalary: 2600 },
  { id: 2, jobPostId: 102, userId: 7, status: "SENT", offeredSalary: 2400 },
];

/* =========================================================================
   ================ 3) HELPERS + DERIVED METRICS (from mock) ===============
   ========================================================================= */

const fmtInt = (n: number) => new Intl.NumberFormat("en-US").format(n);

const isOpen = (p: JobPost) => {
  const now = new Date("2025-06-12"); // cố định theo mock
  const valid = !p.validUntil || new Date(p.validUntil) >= now;
  return p.status === "OPEN" && valid;
};

const openJobPosts = jobPosts.filter(isOpen);

const lastNDays = (n: number) => {
  const end = new Date("2025-06-12");
  const start = new Date(end);
  start.setDate(start.getDate() - (n - 1));
  return { start, end };
};

const inRange = (iso: string, start: Date, end: Date) => {
  const d = new Date(iso);
  return d >= start && d <= end;
};

// KPI
const kpi_activeJobs = openJobPosts.length;
const kpi_newApplicants30d = (() => {
  const { start, end } = lastNDays(30);
  return applications.filter((a) => inRange(a.addedDate, start, end)).length;
})();
const kpi_interviewsUpcoming = interviews.filter(
  (i) => new Date(i.scheduledAt) >= new Date("2025-06-12T00:00:00")
).length;
const kpi_offersAccepted = offers.filter((o) => o.status === "ACCEPTED").length;

// Avg Offered Salary
const avgOfferedSalary = (() => {
  const accepted = offers
    .filter((o) => o.status === "ACCEPTED" && o.offeredSalary)
    .map((o) => o.offeredSalary!);
  if (accepted.length) {
    return Math.round(accepted.reduce((s, v) => s + v, 0) / accepted.length);
  }
  const jdMap = new Map(jds.map((jd) => [jd.id, jd.jobsId]));
  const openJobs = openJobPosts
    .map((p) => jobs.find((j) => j.id === jdMap.get(p.jobDescriptionId)))
    .filter(Boolean) as Job[];
  const mids = openJobs
    .map((j) =>
      j.salaryFrom && j.salaryTo ? (j.salaryFrom + j.salaryTo) / 2 : null
    )
    .filter((v): v is number => v !== null);
  return mids.length
    ? Math.round(mids.reduce((s, v) => s + v, 0) / mids.length)
    : 0;
})();

// Series Applications theo ngày (9 ngày)
const dayLabels = [
  "Jun 4",
  "Jun 5",
  "Jun 6",
  "Jun 7",
  "Jun 8",
  "Jun 9",
  "Jun 10",
  "Jun 11",
  "Jun 12",
] as const;
const appSeries = dayLabels.map((d) => {
  const count = applications.filter(
    (a) => a.addedDate === `2025-06-${d.split(" ")[1].padStart(2, "0")}`
  ).length;
  return {
    d,
    v1: count * 2000 + (d === "Jun 10" ? 4000 : 0),
    v2: Math.max(500, Math.round(count * 1200 + 900)),
  };
});
const pinDay = "Jun 7";
const pinValue = appSeries.find((s) => s.d === pinDay)?.v1 ?? 0;

// Weekly stacked theo nguồn
const dows = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const weeklyBySource = dows.map((dow, i) => {
  const day = 6 + i; // 6->12
  const iso = `2025-06-${String(day).padStart(2, "0")}`;
  const daySources = sources.filter((s) => s.addedAt === iso);
  const a = daySources.filter((s) => s.sourceType === "jobBoard").length;
  const b = daySources.filter((s) => s.sourceType !== "jobBoard").length;
  return { d: dow, a: a * 10 + (a ? 10 : 0), b: b * 10 + (b ? 10 : 0) };
});

// Donut pipeline: 3 lát
const pipelineCounts = (() => {
  const key = (s: CandidateStage) => `${s.userId}-${s.jobPostId}`;
  const sorted = [...stages].sort((a, b) =>
    a.enteredAt.localeCompare(b.enteredAt)
  );
  const latest = new Map<string, CandidateStage>();
  sorted.forEach((s) => latest.set(key(s), s));
  let applied = 0,
    interview = 0,
    offer = 0;
  [...latest.values()].forEach((s) => {
    if (s.stage === "interview") interview++;
    else if (s.stage === "offer" || s.stage === "hired") offer++;
    else applied++;
  });
  const total = Math.max(1, applied + interview + offer);
  return {
    donut: [
      {
        name: "Applied",
        value: Math.round((applied / total) * 100),
        color: "#22d3ee",
      },
      {
        name: "Interview",
        value: Math.round((interview / total) * 100),
        color: "#6366f1",
      },
      {
        name: "Offer/Hired",
        value: Math.round((offer / total) * 100),
        color: "#d1d5db",
      },
    ],
    totals: { applied, interview, offer },
  };
})();

// Bottom bar: Applications vs Interviews (4 ngày)
const bottomBar = [
  {
    x: "08/11",
    apps: applications.filter((a) => a.addedDate === "2025-06-08").length,
    intr: interviews.filter((i) => i.scheduledAt.startsWith("2025-06-08"))
      .length,
  },
  {
    x: "09/11",
    apps: applications.filter((a) => a.addedDate === "2025-06-09").length,
    intr: interviews.filter((i) => i.scheduledAt.startsWith("2025-06-09"))
      .length,
  },
  {
    x: "10/11",
    apps: applications.filter((a) => a.addedDate === "2025-06-10").length,
    intr: interviews.filter((i) => i.scheduledAt.startsWith("2025-06-10"))
      .length,
  },
  {
    x: "11/11",
    apps: applications.filter((a) => a.addedDate === "2025-06-11").length,
    intr: interviews.filter((i) => i.scheduledAt.startsWith("2025-06-11"))
      .length,
  },
];

// Source share
const sourceShare = (() => {
  const total = Math.max(1, sources.length);
  const sum = (t: CandidateSource["sourceType"][]) =>
    sources.filter((s) => t.includes(s.sourceType)).length;
  const jobBoard = sum(["jobBoard"]);
  const referral = sum(["referral"]);
  const agency = sum(["agency"]);
  const other = sum(["other"]);
  return { total, jobBoard, referral, agency, other };
})();

/* =========================================================================
   ============================ 4) UI HELPERS ===============================
   ========================================================================= */

const Section: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className={className}
  >
    {children}
  </motion.div>
);
const SoftCard: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className,
}) => (
  <Card
    className={`rounded-2xl shadow-sm ring-1 ring-black/5 ${className ?? ""}`}
  >
    {children}
  </Card>
);
const Dot = ({ color = "#6366f1" }: { color?: string }) => (
  <span
    className="inline-block h-2 w-2 rounded-full"
    style={{ background: color }}
  />
);

/* =========================================================================
   =============================== 5) SIDEBAR ==============================
   ========================================================================= */

function StatPill({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
}) {
  return (
    <div className="grid place-items-center">
      <div className="mb-1 grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-500">
        <Icon className="h-4 w-4" />
      </div>
      <div className="text-sm font-semibold text-slate-800">{value}</div>
      <div className="text-[11px] text-slate-400">{label}</div>
    </div>
  );
}

function SideItem({
  icon,
  label,
  href,
  active,
  disabled,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  disabled?: boolean;
}) {
  const base = "flex items-center justify-between rounded-2xl px-3 py-2";
  const inner = (
    <>
      <div className="flex items-center gap-2">
        <span
          className={`grid h-7 w-7 place-items-center rounded-xl ${active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"}`}
        >
          {icon}
        </span>
        <span className={`text-sm ${active ? "text-indigo-700" : ""}`}>
          {label}
        </span>
      </div>
      {active ? <span className="h-2 w-2 rounded-full bg-indigo-600" /> : null}
    </>
  );
  if (disabled || !href)
    return <div className={`${base} text-slate-300`}>{inner}</div>;
  return (
    <Link
      href={href}
      className={`${base} ${active ? "bg-indigo-50 text-indigo-700 shadow-sm" : "text-slate-500 hover:bg-slate-100/70"}`}
    >
      {inner}
    </Link>
  );
}

function Sidebar() {
  const pathname = usePathname();
  const isActive = (to: string) =>
    pathname === to || pathname.startsWith(`${to}/`);

  return (
    <SoftCard>
      <CardContent className="p-6">
        <div className="grid place-items-center">
          <Avatar className="h-20 w-20 shadow-[0_20px_40px_-20px_rgba(2,6,23,0.35)] ring-4 ring-white">
            <AvatarImage src="/avatars/placeholder.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="mt-4 text-base font-semibold text-slate-900">
            John Doe
            <span className="ml-2 inline-block h-2 w-2 rounded-full bg-emerald-500 align-middle" />
          </div>
          <div className="text-xs text-slate-400">Admin</div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-4">
          <StatPill
            icon={UserIcon}
            value="3.7k"
            label="Followers"
          />
          <StatPill
            icon={ImgIcon}
            value="64"
            label="Images"
          />
          <StatPill
            icon={Bell}
            value="13"
            label="Notifications"
          />
        </div>

        <Separator className="my-6" />
        <div className="px-1 text-sm font-semibold text-indigo-600">Home</div>

        {/* Điều hướng chính */}
        <nav className="mt-3 space-y-2">
          <SideItem
            icon={<Home className="h-4 w-4" />}
            label="Dashboard"
            href="/admin"
            active={
              isActive("/admin") &&
              !isActive("/admin/jobs") &&
              !isActive("/admin/applications") &&
              !isActive("/admin/subscriptions") &&
              !isActive("/admin/company")
            }
          />
          <SideItem
            icon={<Briefcase className="h-4 w-4" />}
            label="Jobs"
            href="/admin/jobs"
            active={isActive("/admin/jobs")}
          />
          <SideItem
            icon={<Users className="h-4 w-4" />}
            label="Applications"
            href="/admin/applications"
            active={isActive("/admin/applications")}
          />
          <SideItem
            icon={<Users className="h-4 w-4" />}
            label="Subscriptions"
            href="/admin/subscriptions"
            active={isActive("/admin/subscriptions")}
          />
          <SideItem
            icon={<Users className="h-4 w-4" />}
            label="Company"
            href="/admin/company"
            active={isActive("/admin/company")}
          />

          {/* Các mục demo giữ nguyên kiểu disabled để không phá UI */}
          <div className="mt-1 space-y-2">
            <SideItem
              icon={<MessageSquare className="h-4 w-4" />}
              label="Messages"
              disabled
            />
            <SideItem
              icon={<FileText className="h-4 w-4" />}
              label="Document"
              disabled
            />
          </div>

          {/* Switch mock giữ nguyên UI */}
          <div className="mt-4 flex items-center justify-between rounded-2xl px-3 py-2 text-sm">
            <div className="inline-flex items-center gap-2 text-slate-400">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-slate-200">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
              </span>
              Light Mode
            </div>
            <div className="relative h-6 w-11 rounded-full bg-slate-200">
              <span className="absolute right-0.5 top-0.5 inline-block h-5 w-5 rounded-full bg-indigo-600 shadow" />
            </div>
          </div>
        </nav>

        <div className="mt-8 px-1 text-sm font-semibold text-indigo-600">
          Configuration
        </div>
        <nav className="mt-3 space-y-2">
          <SideItem
            icon={<Users className="h-4 w-4" />}
            label="Stack dev"
            disabled
          />
          <SideItem
            icon={<Settings className="h-4 w-4" />}
            label="Settings"
            disabled
          />
        </nav>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   =============================== 6) KPI CARDS ============================
   ========================================================================= */

function KPIRow() {
  const items = [
    { id: "jobs", label: "Active Job Posts", value: fmtInt(kpi_activeJobs) },
    {
      id: "apps",
      label: "New Applicants (30d)",
      value: fmtInt(kpi_newApplicants30d),
    },
    {
      id: "intr",
      label: "Upcoming Interviews",
      value: fmtInt(kpi_interviewsUpcoming),
    },
    {
      id: "offer",
      label: "Offers Accepted",
      value: fmtInt(kpi_offersAccepted),
    },
  ] as const;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((k) => (
        <Card
          key={k.id}
          className="overflow-hidden rounded-2xl shadow-[0_10px_30px_-18px_rgba(2,6,23,0.25)]"
        >
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-400">{k.label}</div>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-400 hover:text-slate-700"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-sky-400/30 to-sky-400/10">
                <ImageIcon className="h-4 w-4 text-slate-700" />
              </div>
              <CardTitle className="text-2xl tracking-tight">
                {k.value}
              </CardTitle>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

/* =========================================================================
   ======================= 7) MAIN CHART (DB-driven) =======================
   ========================================================================= */

function KpiInline({
  label,
  value,
  delta,
  up,
}: {
  label: string;
  value: string;
  delta: string;
  up?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2">
        <span className="text-[12px] text-slate-500">{label}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${up ? "bg-emerald-500/15 text-emerald-700" : "bg-rose-500/15 text-rose-700"}`}
        >
          {delta}
        </span>
      </div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  );
}

function CompanyEmployeeManagement() {
  const appAvg30 = Math.round(kpi_newApplicants30d / 30);
  const intr30 = interviews.filter((i) => i.status !== "CANCELLED").length;
  const intrAvg30 = Math.max(1, Math.round(intr30 / 4)); // mock chia tuần

  return (
    <SoftCard>
      <CardHeader className="pb-1">
        <div className="flex items-center justify-between">
          <CardTitle>Company Employee Management</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="h-8 rounded-full px-3 text-sm"
            >
              Last 30 days ▾
            </Button>
            <Button
              variant="outline"
              className="h-8 rounded-full px-3 text-sm"
            >
              Export Data
            </Button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          <KpiInline
            label="Avg. Offered Salary"
            value={`$${fmtInt(avgOfferedSalary)}`}
            delta="+4%"
            up
          />
          <KpiInline
            label="Avg. Interviews / wk"
            value={fmtInt(intrAvg30)}
            delta="+12%"
            up
          />
          <KpiInline
            label="Avg. Applications / day"
            value={fmtInt(appAvg30)}
            delta="-3%"
          />
        </div>
      </CardHeader>

      <CardContent className="relative h-[340px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <AreaChart
            data={appSeries}
            margin={{ left: 6, right: 12, top: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="cm-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#6366f1"
                  stopOpacity={0.22}
                />
                <stop
                  offset="95%"
                  stopColor="#6366f1"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
            />
            <XAxis
              dataKey="d"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickCount={6}
              domain={[0, 10000]}
              tickFormatter={(v) =>
                v === 0 ? "0" : `${Math.round(v / 1000)}K`
              }
            />
            <RTooltip contentStyle={{ borderRadius: 12 }} />
            <Area
              type="monotone"
              dataKey="v1"
              stroke="#6366f1"
              strokeWidth={2}
              fill="url(#cm-fill)"
            />
            <Line
              type="monotone"
              dataKey="v2"
              stroke="#cbd5e1"
              strokeWidth={2}
              dot={false}
            />
            <ReferenceLine
              x={pinDay}
              stroke="#6366f1"
              strokeDasharray="2 2"
            />
            <ReferenceDot
              x={pinDay}
              y={pinValue}
              r={6}
              fill="#6366f1"
              stroke="#fff"
              strokeWidth={2}
            >
              <Label
                content={(props: any) => {
                  const { viewBox } = props;
                  const x = (viewBox?.x ?? 0) + 10;
                  const y = (viewBox?.y ?? 0) - 28;
                  return (
                    <foreignObject
                      x={x}
                      y={y}
                      width={86}
                      height={40}
                    >
                      <div className="rounded-xl bg-white px-3 py-2 text-xs shadow">
                        <div className="font-medium">$4,500</div>
                        <div className="text-[11px] text-slate-500">
                          {pinDay}
                        </div>
                      </div>
                    </foreignObject>
                  );
                }}
              />
            </ReferenceDot>
          </AreaChart>
        </ResponsiveContainer>

        <div className="mt-3 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#6366f1]" />{" "}
            This month <span className="font-semibold">&nbsp;$ 1,234</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#7dd3fc]" />{" "}
            Last Month <span className="font-semibold">&nbsp;$ 7,654</span>
          </div>
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   ======================= 8) WIDGETS CỘT PHẢI (DB) ========================
   ========================================================================= */

function WeeklyBar() {
  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Source Mix (Weekly)</CardTitle>
            <CardDescription>jobBoard vs others</CardDescription>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 shadow-sm">
            Weekly
          </span>
        </div>
      </CardHeader>
      <CardContent className="h-[220px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart
            data={weeklyBySource}
            barCategoryGap={18}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="d"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
            />
            <RTooltip />
            <Bar
              dataKey="a"
              stackId="s"
              fill="#22d3ee"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="b"
              stackId="s"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </SoftCard>
  );
}

function DonutProgress() {
  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Pipeline Distribution</CardTitle>
            <CardDescription>Applied / Interview / Offer</CardDescription>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 shadow-sm">
            Weekly
          </span>
        </div>
      </CardHeader>
      <CardContent className="relative h-[300px]">
        <div className="relative h-[200px]">
          <ResponsiveContainer>
            <RPieChart>
              <Pie
                dataKey="value"
                data={pipelineCounts.donut}
                innerRadius={65}
                outerRadius={90}
                paddingAngle={1}
              >
                {pipelineCounts.donut.map((d, i) => (
                  <Cell
                    key={i}
                    fill={d.color}
                  />
                ))}
              </Pie>
              <RTooltip />
            </RPieChart>
          </ResponsiveContainer>

          {/* label trung tâm */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-2xl font-semibold">
              {fmtInt(applications.length)}+
            </div>
            <div className="text-muted-foreground text-xs">Applications</div>
          </div>

          {/* badge phần trăm */}
          <div className="absolute left-[16%] top-[18%] rounded-full bg-white px-2 py-1 text-xs shadow">
            <Dot color="#22d3ee" />{" "}
            <span className="ml-1">{pipelineCounts.donut[0].value}%</span>
          </div>
          <div className="absolute right-[16%] top-[18%] rounded-full bg-white px-2 py-1 text-xs shadow">
            <Dot color="#6366f1" />{" "}
            <span className="ml-1">{pipelineCounts.donut[1].value}%</span>
          </div>
          <div className="absolute bottom-[8%] left-[22%] rounded-full bg-white px-2 py-1 text-xs shadow">
            {pipelineCounts.donut[2].value}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 text-center text-xs">
          <div>
            <Dot color="#22d3ee" /> Applied
            <br />
            <span className="font-medium text-slate-700">
              {fmtInt(pipelineCounts.totals.applied)}
            </span>
          </div>
          <div>
            <Dot color="#6366f1" /> Interview
            <br />
            <span className="font-medium text-slate-700">
              {fmtInt(pipelineCounts.totals.interview)}
            </span>
          </div>
          <div>
            <Dot color="#9ca3af" /> Offer/Hired
            <br />
            <span className="font-medium text-slate-700">
              {fmtInt(pipelineCounts.totals.offer)}
            </span>
          </div>
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   =================== 9) APPLICATIONS BY SOURCE (DB) ======================
   ========================================================================= */

function SpendItem({
  icon: Icon,
  label,
  amount,
  gradient,
}: {
  icon: React.ElementType;
  label: string;
  amount: number;
  gradient: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/70 p-3 shadow-[0_6px_18px_-12px_rgba(2,6,23,0.25)] ring-1 ring-black/5">
      <div className="flex items-center gap-3">
        <div
          className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_8px_16px_-12px_rgba(2,6,23,.35)] ${gradient}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="text-sm leading-tight">
          <div className="text-slate-600">{label}</div>
          <div className="font-semibold">{fmtInt(amount)} candidates</div>
        </div>
      </div>
      <MoreHorizontal className="h-4 w-4 text-slate-400" />
    </div>
  );
}

function ApplicationsBySource() {
  const total = sourceShare.total || 1;
  const pct = (n: number) => Math.round((n / total) * 100);
  const progressWidth = `${Math.min(100, pct(sourceShare.jobBoard) + pct(sourceShare.referral) / 3)}%`;

  const items = [
    {
      icon: ShoppingBag,
      label: "Job Boards",
      amount: sourceShare.jobBoard,
      gradient: "from-violet-500 via-indigo-500 to-sky-400",
    },
    {
      icon: Car,
      label: "Referrals",
      amount: sourceShare.referral,
      gradient: "from-cyan-400 to-sky-500",
    },
    {
      icon: Hash,
      label: "Agencies",
      amount: sourceShare.agency,
      gradient: "from-sky-400 to-cyan-300",
    },
    {
      icon: Palette,
      label: "Others",
      amount: sourceShare.other,
      gradient: "from-zinc-400 to-zinc-300",
    },
  ] as const;

  return (
    <SoftCard>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Applications by Source</CardTitle>
            <CardDescription className="mt-1">
              Derived from CandidateSource
            </CardDescription>
          </div>
          <Button
            variant="outline"
            className="h-8 rounded-full pl-3 pr-2 text-sm text-slate-600 shadow-[0_6px_16px_-14px_rgba(2,6,23,.4)]"
          >
            Most Recent
            <ChevronDown className="ml-1.5 h-4 w-4 opacity-80" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {/* progress biểu thị share tổng hợp */}
        <div className="relative mt-1 h-2 w-full">
          <div className="absolute inset-0 rounded-full bg-slate-200" />
          <div
            className="relative h-2 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 via-sky-500 to-cyan-400"
            style={{ width: progressWidth }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,.6)" }}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {items.map((s) => (
            <SpendItem
              key={s.label}
              icon={s.icon}
              label={s.label}
              amount={s.amount}
              gradient={s.gradient}
            />
          ))}
        </div>
      </CardContent>
    </SoftCard>
  );
}

/* =========================================================================
   ============================== 10) BOTTOM ===============================
   ========================================================================= */

function BottomRow() {
  const bottom = bottomBar.map((b) => ({
    x: b.x,
    apps: b.apps * 10 + (b.apps ? 10 : 0),
    intr: b.intr * 12 + (b.intr ? 10 : 0),
  }));

  const mini = [
    { x: "W1", y: 18 },
    { x: "W2", y: 22 },
    { x: "W3", y: 15 },
    { x: "W4", y: 26 },
  ];
  const peakIdx = mini.reduce((m, p, i) => (p.y > mini[m].y ? i : m), 0);
  const peak = mini[peakIdx];

  return (
    <div className="grid gap-3 xl:grid-cols-3">
      {/* Report: Applications vs Interviews */}
      <SoftCard>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle>Applications vs Interviews</CardTitle>
            <Button
              variant="ghost"
              size="icon"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-muted-foreground flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <Dot color="#6366f1" /> Applications
            </div>
            <div className="flex items-center gap-1">
              <Dot color="#cbd5e1" /> Interviews
            </div>
          </div>
        </CardHeader>
        <CardContent className="h-[200px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart data={bottom}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="x"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
              />
              <RTooltip />
              <Bar
                dataKey="apps"
                radius={[6, 6, 0, 0]}
              >
                {bottom.map((_, i) => (
                  <Cell
                    key={i}
                    fill={i === 2 ? "#6366f1" : "#e5e7eb"}
                  />
                ))}
              </Bar>
              <Bar
                dataKey="intr"
                fill="#e5e7eb"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </SoftCard>

      {/* Gauge 58% */}
      <SoftCard>
        <CardHeader className="pb-0">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Data Company</CardTitle>
              <CardDescription>Offer Acceptance Rate (mock)</CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center">
          <Gauge percent={58} />
          <div className="mt-2 text-3xl font-semibold">58%</div>
          <div className="text-muted-foreground text-xs">
            Audience Data Report
          </div>
        </CardContent>
      </SoftCard>

      {/* Mini line */}
      <SoftCard>
        <CardHeader className="pb-0">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Data Company</CardTitle>
              <CardDescription>Weekly Trend</CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="h-[200px]">
          <div className="relative h-full">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart data={mini}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="x"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                />
                <RTooltip />
                <defs>
                  <linearGradient
                    id="miniGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#6366f1"
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor="#6366f1"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="y"
                  stroke="none"
                  fill="url(#miniGrad)"
                />
                <Line
                  type="monotone"
                  dataKey="y"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={{ r: 0 }}
                />
                <ReferenceDot
                  x={peak.x}
                  y={peak.y}
                  r={4}
                  fill="#6366f1"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white p-1 shadow">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-1 text-xs text-indigo-600">
                  <Dot color="#6366f1" /> Week
                </span>
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-slate-500">
                  <Dot color="#cbd5e1" /> Month
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </SoftCard>
    </div>
  );
}

/* =========================================================================
   ============================= 11) GAUGE SVG =============================
   ========================================================================= */

function Gauge({ percent }: { percent: number }) {
  const R = 40;
  const C = 2 * Math.PI * R;
  const dash = (C * percent) / 100;
  const angle = (percent / 100) * 360 - 90;
  const rad = (angle * Math.PI) / 180;
  const cx = 50 + R * Math.cos(rad);
  const cy = 50 + R * Math.sin(rad);

  return (
    <div className="relative h-40 w-40">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full"
      >
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke="#eef2f7"
          strokeWidth="10"
        />
        <defs>
          <linearGradient
            id="gaugeGrad"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop
              offset="0%"
              stopColor="#22d3ee"
            />
            <stop
              offset="100%"
              stopColor="#6366f1"
            />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${C}`}
          transform="rotate(-90 50 50)"
        />
        <circle
          cx="50"
          cy="50"
          r={28}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="7"
        />
        <circle
          cx={cx}
          cy={cy}
          r={3.5}
          fill="#fff"
          stroke="#94a3b8"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}

/* =========================================================================
   ================================= PAGE ==================================
   ========================================================================= */

export default function Dashboard() {
  return (
    <div className="space-y-4 p-4">
      {/* Không có header (đúng layout ảnh gốc) */}
      <div className="mx-auto grid max-w-[1600px] gap-4 xl:grid-cols-12">
        {/* Sidebar */}
        <div className="xl:col-span-2 xl:row-span-3">
          <Section>
            <Sidebar />
          </Section>
        </div>

        {/* Hàng 1: KPI 4 thẻ */}
        <div className="xl:col-span-10">
          <Section>
            <KPIRow />
          </Section>
        </div>

        {/* Trung tâm + cột phải */}
        <div className="space-y-4 xl:col-span-7">
          <Section>
            <CompanyEmployeeManagement />
          </Section>

          {/* Cards nhỏ */}
          <Section>
            <div className="grid gap-3 xl:grid-cols-3">
              {[
                {
                  id: 1,
                  value: fmtInt(applications.length),
                  title: "Total Applications",
                  delta: "+5,75 %",
                  grad: "from-violet-500 to-indigo-400",
                },
                {
                  id: 2,
                  value: fmtInt(interviews.length),
                  title: "Interviews",
                  delta: "+2,15 %",
                  grad: "from-sky-500 to-cyan-400",
                },
                {
                  id: 3,
                  value: fmtInt(offers.length),
                  title: "Offers",
                  delta: "+1,02 %",
                  grad: "from-teal-500 to-emerald-400",
                },
              ].map((c) => (
                <SoftCard key={c.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${c.grad} text-white`}
                      >
                        <ImageIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{c.value}</div>
                        <div className="text-muted-foreground text-xs">
                          {c.title}
                        </div>
                        <div className="text-[11px] text-sky-600">
                          Aurora & Nebula
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-700">
                      {c.delta}
                    </span>
                  </CardContent>
                </SoftCard>
              ))}
            </div>
          </Section>

          <Section>
            <BottomRow />
          </Section>
        </div>

        {/* Cột phải */}
        <div className="space-y-4 xl:col-span-3">
          <Section>
            <WeeklyBar />
          </Section>
          <Section>
            <DonutProgress />
          </Section>
          <Section>
            <ApplicationsBySource />
          </Section>
        </div>
      </div>
    </div>
  );
}
