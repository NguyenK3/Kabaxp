"use client";

import * as React from "react";
import { useMemo, useState, useEffect } from "react";
import { motion } from "motion/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

// icons
import {
  Plus,
  Edit2,
  Trash2,
  MoreHorizontal,
  Check,
  X,
  Mail,
  Search,
  MoveRight,
  GripVertical,
  Briefcase,
  MapPin,
  DollarSign,
  FileText,
  Link as LinkIcon,
  Italic,
  Bold,
  List,
  Type,
  Users,
  UserRoundCheck,
  Building2,
  GitBranch,
  Sparkle,
  BarChart3,
  Gauge,
} from "lucide-react";

// recharts (client-only)
import type { ResponsiveContainerProps } from "recharts";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

/* =============================== TYPES =============================== */

type Currency = "USD" | "VND";
type JobStatus = "OPEN" | "PAUSED" | "CLOSED";
type Stage =
  | "APPLIED"
  | "SCREEN"
  | "INTERVIEW"
  | "OFFER"
  | "HIRED"
  | "REJECTED";

type User = {
  id: number;
  name: string;
  role: "ADMIN" | "RECRUITER" | "HIRING_MANAGER" | "INTERVIEWER";
};
type Job = {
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
type Candidate = {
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
type Approval = {
  id: number;
  jobId: number;
  approverId: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  comment?: string;
  date?: string;
};
type TeamMember = {
  userId: number;
  jobId: number;
  role: "RECRUITER" | "HIRING_MANAGER" | "INTERVIEWER";
};

/* ============================== MOCK ============================== */

const MOCK_NOW = "2025-08-20T09:00:00.000Z";
const newId = () => Math.floor(Math.random() * 1e9);

const users: User[] = [
  { id: 1, name: "John Admin", role: "ADMIN" },
  { id: 2, name: "Jane Recruiter", role: "RECRUITER" },
  { id: 3, name: "Helen Hiring", role: "HIRING_MANAGER" },
  { id: 4, name: "Tom Interviewer", role: "INTERVIEWER" },
  { id: 5, name: "Anna Interviewer", role: "INTERVIEWER" },
];

const initialJobs: Job[] = [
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

const initialCandidates: Candidate[] = [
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

const initialTeam: TeamMember[] = [
  { userId: 2, jobId: 101, role: "RECRUITER" },
  { userId: 3, jobId: 101, role: "HIRING_MANAGER" },
  { userId: 4, jobId: 101, role: "INTERVIEWER" },
  { userId: 2, jobId: 102, role: "RECRUITER" },
  { userId: 3, jobId: 102, role: "HIRING_MANAGER" },
  { userId: 5, jobId: 102, role: "INTERVIEWER" },
];

const initialApprovals: Approval[] = [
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
const kpi = [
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

const performanceDaily = [
  { d: "Mon", apps: 18, screen: 9, iv: 7, offer: 2 },
  { d: "Tue", apps: 22, screen: 12, iv: 8, offer: 2 },
  { d: "Wed", apps: 25, screen: 14, iv: 10, offer: 3 },
  { d: "Thu", apps: 19, screen: 10, iv: 9, offer: 2 },
  { d: "Fri", apps: 30, screen: 16, iv: 12, offer: 4 },
  { d: "Sat", apps: 14, screen: 7, iv: 4, offer: 1 },
  { d: "Sun", apps: 10, screen: 5, iv: 3, offer: 0 },
];

const sourceBar = [
  { name: "Job Board", count: 120 },
  { name: "Referral", count: 58 },
  { name: "Agency", count: 32 },
  { name: "Other", count: 23 },
];

const pipelinePie = [
  { name: "Applied", value: 120 },
  { name: "Screen", value: 48 },
  { name: "Interview", value: 32 },
  { name: "Offer", value: 9 },
  { name: "Hired", value: 5 },
];

const activityFeed = [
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

/* =============================== UTILS =============================== */

const currencySymbol = (c: Currency) => (c === "USD" ? "$" : "₫");
const stagePretty: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREEN: "Screen",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};
const stageOrder: Stage[] = [
  "APPLIED",
  "SCREEN",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
];
const jobStatusColor: Record<JobStatus, string> = {
  OPEN: "bg-emerald-100 text-emerald-700",
  PAUSED: "bg-amber-100 text-amber-700",
  CLOSED: "bg-rose-100 text-rose-700",
};

// avoid hydration diff for charts
function useClientMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/* ============================= PAGE ============================= */

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [cands, setCands] = useState<Candidate[]>(initialCandidates);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [approvals, setApprovals] = useState<Approval[]>(initialApprovals);
  const [selectedJobId, setSelectedJobId] = useState<number>(initialJobs[0].id);

  const selectedJob = jobs.find((j) => j.id === selectedJobId)!;
  const candidatesByJob = useMemo(
    () => cands.filter((c) => c.jobId === selectedJobId),
    [cands, selectedJobId]
  );
  const mounted = useClientMounted();

  const nowISO = () => new Date().toISOString();

  function createJob(data: Partial<Job>) {
    const j: Job = {
      id: newId(),
      title: data.title ?? "New Job",
      department: data.department ?? "",
      location: data.location ?? "",
      salaryFrom: data.salaryFrom ?? null,
      salaryTo: data.salaryTo ?? null,
      currency: data.currency ?? "USD",
      status: data.status ?? "OPEN",
      recruiterId: data.recruiterId ?? 2,
      hiringManagerId: data.hiringManagerId ?? 3,
      jdHtml: data.jdHtml ?? "<p>Write job description...</p>",
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    setJobs((arr) => [j, ...arr]);
    setSelectedJobId(j.id);
  }

  function updateJob(idJob: number, patch: Partial<Job>) {
    setJobs((arr) =>
      arr.map((j) =>
        j.id === idJob ? { ...j, ...patch, updatedAt: nowISO() } : j
      )
    );
  }

  function deleteJob(idJob: number) {
    setJobs((arr) => arr.filter((j) => j.id !== idJob));
    setCands((arr) => arr.filter((c) => c.jobId !== idJob));
    setTeam((arr) => arr.filter((t) => t.jobId !== idJob));
    setApprovals((arr) => arr.filter((a) => a.jobId !== idJob));
    const next = jobs.find((j) => j.id !== idJob)?.id;
    if (next) setSelectedJobId(next);
  }

  function moveCandidate(idCand: number, toStage: Stage) {
    setCands((arr) =>
      arr.map((c) => (c.id === idCand ? { ...c, stage: toStage } : c))
    );
  }

  function addCandidate(jobId: number, name: string, email: string) {
    setCands((arr) => [
      {
        id: newId(),
        jobId,
        name,
        email,
        source: "jobBoard",
        stage: "APPLIED",
        rating: 3,
      },
      ...arr,
    ]);
  }

  function addTeamMember(
    jobId: number,
    userId: number,
    role: TeamMember["role"]
  ) {
    setTeam((arr) => [{ jobId, userId, role }, ...arr]);
  }

  function setApproval(
    jobId: number,
    approverId: number,
    status: Approval["status"]
  ) {
    setApprovals((arr) => {
      const ex = arr.find(
        (a) => a.jobId === jobId && a.approverId === approverId
      );
      if (ex)
        return arr.map((a) =>
          a === ex
            ? { ...a, status, date: new Date().toISOString().slice(0, 10) }
            : a
        );
      return [
        {
          id: newId(),
          jobId,
          approverId,
          status,
          date: new Date().toISOString().slice(0, 10),
        },
        ...arr,
      ];
    });
  }

  return (
    <div className="p-4">
      <div className="mx-auto grid max-w-[1600px] gap-4 xl:grid-cols-12">
        {/* LEFT: sidebar */}
        <div className="xl:col-span-3">
          <JobSidebar
            jobs={jobs}
            selectedId={selectedJobId}
            onSelect={setSelectedJobId}
            onCreate={createJob}
            onEdit={(j) => updateJob(j.id, j)}
            onDelete={deleteJob}
          />
        </div>

        {/* RIGHT */}
        <div className="space-y-4 xl:col-span-9">
          <KPIGrid />
          <FilterBar onCreate={() => {}} />

          <Card className="rounded-2xl">
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle className="text-xl">{selectedJob.title}</CardTitle>
                <CardDescription>
                  {selectedJob.department} • {selectedJob.location} •{" "}
                  {selectedJob.salaryFrom
                    ? `${currencySymbol(selectedJob.currency)}${selectedJob.salaryFrom}-${selectedJob.salaryTo}`
                    : "Salary: TBD"}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  className={`${jobStatusColor[selectedJob.status]} border-0`}
                >
                  {selectedJob.status}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    updateJob(selectedJobId, {
                      status: selectedJob.status === "OPEN" ? "PAUSED" : "OPEN",
                    })
                  }
                >
                  {selectedJob.status === "OPEN" ? "Pause" : "Reopen"}
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <Tabs
                defaultValue="overview"
                className="w-full"
              >
                <TabsList className="mb-4 grid w-full grid-cols-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
                  <TabsTrigger value="candidates">Candidates</TabsTrigger>
                  <TabsTrigger value="team">Team & Approvals</TabsTrigger>
                  <TabsTrigger value="jd">JD Editor</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>

                {/* OVERVIEW */}
                <TabsContent value="overview">
                  <div className="grid gap-4 lg:grid-cols-12">
                    <Card className="rounded-2xl lg:col-span-8">
                      <CardHeader className="flex-row items-center justify-between space-y-0">
                        <div>
                          <CardTitle>Recruiting Performance</CardTitle>
                          <CardDescription>
                            Applications → Screens → Interviews → Offers
                          </CardDescription>
                        </div>
                        <Badge
                          variant="outline"
                          className="gap-1"
                        >
                          <BarChart3 className="h-4 w-4" /> Weekly
                        </Badge>
                      </CardHeader>
                      <CardContent className="h-[300px]">
                        {mounted ? (
                          <ResponsiveContainer
                            width="100%"
                            height="100%"
                          >
                            <AreaChart data={performanceDaily}>
                              <defs>
                                <linearGradient
                                  id="apps"
                                  x1="0"
                                  y1="0"
                                  x2="0"
                                  y2="1"
                                >
                                  <stop
                                    offset="5%"
                                    stopOpacity={0.6}
                                  />
                                  <stop
                                    offset="95%"
                                    stopOpacity={0}
                                  />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="d" />
                              <YAxis allowDecimals={false} />
                              <Tooltip />
                              <Area
                                type="monotone"
                                dataKey="apps"
                                strokeWidth={2}
                                stroke="currentColor"
                                fillOpacity={0.15}
                                fill="url(#apps)"
                              />
                              <Line
                                type="monotone"
                                dataKey="screen"
                                strokeWidth={2}
                              />
                              <Line
                                type="monotone"
                                dataKey="iv"
                                strokeWidth={2}
                              />
                              <Line
                                type="monotone"
                                dataKey="offer"
                                strokeWidth={2}
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
                        )}
                      </CardContent>
                    </Card>

                    <div className="space-y-4 lg:col-span-4">
                      <Card className="rounded-2xl">
                        <CardHeader className="space-y-1">
                          <CardTitle>Pipeline Conversion</CardTitle>
                          <CardDescription>Applied → Hired</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[220px]">
                          {mounted ? (
                            <ResponsiveContainer
                              width="100%"
                              height="100%"
                            >
                              <PieChart>
                                <Pie
                                  data={pipelinePie}
                                  dataKey="value"
                                  nameKey="name"
                                  innerRadius={55}
                                  outerRadius={80}
                                >
                                  {pipelinePie.map((_, idx) => (
                                    <Cell key={idx} />
                                  ))}
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            </ResponsiveContainer>
                          ) : (
                            <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
                          )}
                        </CardContent>
                      </Card>

                      <Card className="rounded-2xl">
                        <CardHeader className="space-y-1">
                          <CardTitle>Source Performance</CardTitle>
                          <CardDescription>
                            Top sources by candidates
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="h-[220px]">
                          {mounted ? (
                            <ResponsiveContainer
                              width="100%"
                              height="100%"
                            >
                              <BarChart data={sourceBar}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Bar dataKey="count" />
                              </BarChart>
                            </ResponsiveContainer>
                          ) : (
                            <div className="bg-muted h-full w-full animate-pulse rounded-xl" />
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 lg:grid-cols-12">
                    <Card className="rounded-2xl lg:col-span-4">
                      <CardHeader className="flex-row items-center justify-between space-y-0">
                        <CardTitle>Activity</CardTitle>
                        <Badge
                          variant="outline"
                          className="gap-1"
                        >
                          <GitBranch className="h-4 w-4" /> Live
                        </Badge>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {activityFeed.map((a) => (
                            <div
                              key={a.id}
                              className="flex items-start gap-3 rounded-xl border p-3"
                            >
                              <a.icon className="text-muted-foreground mt-0.5 h-4 w-4" />
                              <div className="text-sm">
                                <div className="font-medium">{a.text}</div>
                                <div className="text-muted-foreground text-xs">
                                  {a.meta}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="rounded-2xl lg:col-span-8">
                      <CardHeader className="flex-row items-center justify-between space-y-0">
                        <div>
                          <CardTitle>Jobs (All)</CardTitle>
                          <CardDescription>
                            Quick view of jobs metadata
                          </CardDescription>
                        </div>
                        <Button size="sm">
                          <Plus className="mr-1.5 h-4 w-4" />
                          New
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-hidden rounded-2xl border">
                          <table className="w-full border-collapse text-sm">
                            <thead className="bg-muted/50">
                              <tr>
                                <th className="p-3 text-left">Title</th>
                                <th className="p-3 text-left">Dept</th>
                                <th className="p-3 text-left">Location</th>
                                <th className="p-3 text-left">Salary</th>
                                <th className="p-3 text-left">Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {initialJobs.map((j) => (
                                <tr
                                  key={j.id}
                                  className="border-t"
                                >
                                  <td className="p-3">{j.title}</td>
                                  <td className="p-3">{j.department}</td>
                                  <td className="p-3">{j.location}</td>
                                  <td className="p-3">
                                    {j.salaryFrom
                                      ? `${currencySymbol(j.currency)}${j.salaryFrom}-${j.salaryTo}`
                                      : "TBD"}
                                  </td>
                                  <td className="p-3">
                                    <Badge
                                      className={`${jobStatusColor[j.status]} border-0`}
                                    >
                                      {j.status}
                                    </Badge>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* PIPELINE (only this UI changed to match your image) */}
                <TabsContent value="pipeline">
                  <PipelineKanban
                    candidates={candidatesByJob}
                    onMove={moveCandidate}
                  />
                </TabsContent>

                {/* CANDIDATES */}
                <TabsContent value="candidates">
                  <CandidatesTable
                    rows={candidatesByJob}
                    onAdd={(name, email) =>
                      addCandidate(selectedJobId, name, email)
                    }
                  />
                </TabsContent>

                {/* TEAM & APPROVALS */}
                <TabsContent value="team">
                  <TeamApprovals
                    job={selectedJob}
                    team={team.filter((t) => t.jobId === selectedJobId)}
                    onAdd={(uid, role) =>
                      addTeamMember(selectedJobId, uid, role)
                    }
                    approvals={approvals.filter(
                      (a) => a.jobId === selectedJobId
                    )}
                    onSet={(uid, st) => setApproval(selectedJobId, uid, st)}
                  />
                </TabsContent>

                {/* JD EDITOR */}
                <TabsContent value="jd">
                  <JDEditor
                    html={selectedJob.jdHtml ?? ""}
                    onChange={(html) =>
                      updateJob(selectedJobId, { jdHtml: html })
                    }
                  />
                </TabsContent>

                {/* SETTINGS */}
                <TabsContent value="settings">
                  <JobSettings
                    job={selectedJob}
                    onUpdate={(p) => updateJob(selectedJobId, p)}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* =============================== SUB-COMPONENTS =============================== */

function KPIGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpi.map((k, i) => {
        const Icon = k.icon;
        return (
          <motion.div
            key={k.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="overflow-hidden rounded-2xl">
              <div className="bg-gradient-to-r from-indigo-50 to-transparent p-4 dark:from-indigo-900/20">
                <div className="flex items-center justify-between">
                  <div className="text-muted-foreground text-sm">{k.label}</div>
                  <Badge
                    variant="secondary"
                    className="gap-1"
                  >
                    <Gauge className="h-3.5 w-3.5" /> {k.delta}
                  </Badge>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-2xl font-semibold">{k.value}</div>
                  <div className="bg-background rounded-xl border p-2">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

function FilterBar({ onCreate }: { onCreate: () => void }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="flex flex-wrap items-center gap-2 p-4">
        <div className="relative">
          <Search className="text-muted-foreground pointer-events-none absolute left-2 top-2.5 h-4 w-4" />
          <Input
            placeholder="Search jobs / candidates…"
            className="w-80 pl-8"
          />
        </div>
        <select className="bg-background h-9 rounded-md border px-2">
          <option>All departments</option>
          <option>Engineering</option>
          <option>Design</option>
        </select>
        <select className="bg-background h-9 rounded-md border px-2">
          <option>Status: All</option>
          <option>Open</option>
          <option>Paused</option>
          <option>Closed</option>
        </select>
        <div className="ml-auto">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-1.5 h-4 w-4" />
                New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Job</DialogTitle>
              </DialogHeader>
              <JobForm
                onSubmit={() => {}}
                submitLabel="Create"
              />
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------ Sidebar ------------------------------ */

function JobSidebar({
  jobs,
  selectedId,
  onSelect,
  onCreate,
  onEdit,
  onDelete,
}: {
  jobs: Job[];
  selectedId: number;
  onSelect: (id: number) => void;
  onCreate: (data: Partial<Job>) => void;
  onEdit: (job: Job) => void;
  onDelete: (id: number) => void;
}) {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <Building2 className="text-muted-foreground h-4 w-4" />
          <CardTitle className="text-lg">Jobs</CardTitle>
        </div>
        <Dialog
          open={openCreate}
          onOpenChange={setOpenCreate}
        >
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="mr-1.5 h-4 w-4" />
              New
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Job</DialogTitle>
            </DialogHeader>
            <JobForm
              onSubmit={(data) => {
                onCreate(data);
                setOpenCreate(false);
              }}
              submitLabel="Create"
            />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="relative mb-3">
          <Search className="text-muted-foreground absolute left-2 top-2.5 h-4 w-4" />
          <Input
            placeholder="Search job..."
            className="pl-8"
          />
        </div>
        <ScrollArea className="h-[650px] pr-2">
          <div className="space-y-2">
            {jobs.map((j) => (
              <div
                key={j.id}
                role="button"
                onClick={() => onSelect(j.id)}
                className={`hover:bg-muted/40 rounded-2xl border p-3 transition ${
                  selectedId === j.id
                    ? "border-indigo-300 bg-indigo-50"
                    : "border-transparent"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="gap-1 px-2 py-0"
                      >
                        <Briefcase className="h-3.5 w-3.5" /> {j.department}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className={`${jobStatusColor[j.status]} border-0`}
                      >
                        {j.status}
                      </Badge>
                    </div>
                    <div className="mt-2 text-base font-semibold">
                      {j.title}
                    </div>
                    <div className="text-muted-foreground mt-1 flex items-center gap-4 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {j.location}
                      </span>
                      {j.salaryFrom ? (
                        <span className="inline-flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          {currencySymbol(j.currency)}
                          {j.salaryFrom} - {j.salaryTo}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="icon"
                        variant="ghost"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-40"
                    >
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelect(j.id);
                        }}
                      >
                        Open
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit(j);
                        }}
                      >
                        <Edit2 className="mr-2 h-4 w-4" /> Quick Edit
                      </DropdownMenuItem>
                      <AlertDelete onConfirm={() => onDelete(j.id)}>
                        <DropdownMenuItem
                          onSelect={(ev) => ev.preventDefault()}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Delete…
                        </DropdownMenuItem>
                      </AlertDelete>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function AlertDelete({
  children,
  onConfirm,
}: {
  children: React.ReactNode;
  onConfirm: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog
      open={open}
      onOpenChange={setOpen}
    >
      <div onClick={() => setOpen(true)}>{children}</div>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this job?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-rose-600 hover:bg-rose-700"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* ------------------------------ Pipeline (HTML5 DnD — redesigned) ------------------------------ */

/* ------------------------------ Pipeline (HTML5 DnD — fixed overflow) ------------------------------ */
function PipelineKanban({
  candidates,
  onMove,
}: {
  candidates: Candidate[];
  onMove: (id: number, s: Stage) => void;
}) {
  const grouped = React.useMemo(() => {
    const g: Record<Stage, Candidate[]> = {
      APPLIED: [],
      SCREEN: [],
      INTERVIEW: [],
      OFFER: [],
      HIRED: [],
      REJECTED: [],
    };
    candidates.forEach((c) => g[c.stage].push(c));
    return g;
  }, [candidates]);

  const [dragId, setDragId] = React.useState<number | null>(null);

  const dot: Record<Stage, string> = {
    APPLIED: "bg-sky-500",
    SCREEN: "bg-indigo-500",
    INTERVIEW: "bg-violet-500",
    OFFER: "bg-emerald-500",
    HIRED: "bg-lime-500",
    REJECTED: "bg-rose-500",
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stageOrder.map((stage) => (
        <div
          key={stage}
          className="overflow-hidden rounded-2xl border bg-white/70 p-3 shadow-sm backdrop-blur dark:bg-slate-950/40"
          onDragOver={(e: React.DragEvent<HTMLDivElement>) =>
            e.preventDefault()
          }
          onDrop={(e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            const idTxt = e.dataTransfer.getData("text/plain");
            const candId = Number(idTxt);
            if (Number.isFinite(candId)) onMove(candId, stage);
            setDragId(null);
          }}
        >
          {/* column header */}
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`inline-block h-2 w-2 rounded-full ${dot[stage]}`}
              />
              <div className="text-[15px] font-semibold">
                {stagePretty[stage]}
              </div>
            </div>
            <div className="bg-muted text-foreground/70 rounded-full px-2 py-0.5 text-[11px]">
              {grouped[stage].length}
            </div>
          </div>

          {/* list */}
          <div className="space-y-2">
            {grouped[stage].map((c) => (
              <div
                key={c.id}
                className={`bg-background rounded-2xl border p-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,.35)] transition ${
                  dragId === c.id ? "opacity-90 ring-2 ring-indigo-300" : ""
                }`}
                draggable
                onDragStart={(e: React.DragEvent<HTMLDivElement>) => {
                  e.dataTransfer.setData("text/plain", String(c.id));
                  e.dataTransfer.effectAllowed = "move";
                  setDragId(c.id);
                }}
                onDragEnd={() => setDragId(null)}
              >
                {/* top meta row */}
                <div className="text-muted-foreground mb-2 flex min-w-0 items-center gap-2 text-xs">
                  <Badge
                    variant="outline"
                    className="px-2 py-0 text-[10px] capitalize"
                  >
                    {c.source}
                  </Badge>

                  {/* Email: giới hạn bề rộng + truncate để không tràn card */}
                  <span
                    className="ml-auto inline-flex min-w-0 items-center gap-1"
                    title={c.email}
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="block max-w-[140px] overflow-hidden text-ellipsis whitespace-nowrap md:max-w-[160px] lg:max-w-[180px] xl:max-w-[200px]">
                      {c.email}
                    </span>
                  </span>
                </div>

                {/* identity row */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarImage src="/avatars/placeholder.png" />
                    <AvatarFallback>{c.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium leading-tight">
                      {c.name}
                    </div>
                    <div className="text-muted-foreground text-[11px]">
                      Rating: {"★".repeat(c.rating)}
                      {"☆".repeat(5 - c.rating)}
                    </div>
                  </div>
                </div>

                {/* actions */}
                <div className="mt-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2"
                      >
                        Move <MoveRight className="ml-1 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {stageOrder
                        .filter((s) => s !== stage)
                        .map((s) => (
                          <DropdownMenuItem
                            key={s}
                            onClick={() => onMove(c.id, s)}
                          >
                            {stagePretty[s]}
                          </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ Candidates Table ------------------------------ */

function CandidatesTable({
  rows,
  onAdd,
}: {
  rows: Candidate[];
  onAdd: (name: string, email: string) => void;
}) {
  const [q, setQ] = useState("");
  const [stage, setStage] = useState<Stage | "ALL">("ALL");
  const filtered = rows.filter(
    (r) =>
      (stage === "ALL" || r.stage === stage) &&
      (r.name.toLowerCase().includes(q.toLowerCase()) ||
        r.email.toLowerCase().includes(q.toLowerCase()))
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <div className="relative">
          <Search className="text-muted-foreground absolute left-2 top-2.5 h-4 w-4" />
          <Input
            placeholder="Search candidate…"
            className="w-72 pl-8"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {stage === "ALL" ? "All stages" : stagePretty[stage]}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setStage("ALL")}>
              All
            </DropdownMenuItem>
            {stageOrder.map((s) => (
              <DropdownMenuItem
                key={s}
                onClick={() => setStage(s)}
              >
                {stagePretty[s]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto flex items-center gap-2">
          <Input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-44"
          />
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-56"
          />
          <Button
            onClick={() => {
              if (name && email) {
                onAdd(name, email);
                setName("");
                setEmail("");
              }
            }}
          >
            <Plus className="mr-1.5 h-4 w-4" /> Add
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-3 text-left">Candidate</th>
              <th className="p-3 text-left">Source</th>
              <th className="p-3 text-left">Stage</th>
              <th className="p-3 text-left">Rating</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.id}
                className="border-t"
              >
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/placeholder.png" />
                      <AvatarFallback>{c.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{c.name}</div>
                      <div className="text-muted-foreground text-xs">
                        {c.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <Badge variant="outline">{c.source}</Badge>
                </td>
                <td className="p-3">{stagePretty[c.stage]}</td>
                <td className="p-3">
                  {"★".repeat(c.rating)}
                  {"☆".repeat(5 - c.rating)}
                </td>
                <td className="p-3">
                  <Button
                    size="sm"
                    variant="ghost"
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-muted-foreground p-8 text-center"
                >
                  No candidates
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------ Team & Approvals ------------------------------ */

function TeamApprovals({
  job,
  team,
  onAdd,
  approvals,
  onSet,
}: {
  job: Job;
  team: TeamMember[];
  onAdd: (userId: number, role: TeamMember["role"]) => void;
  approvals: Approval[];
  onSet: (uid: number, st: Approval["status"]) => void;
}) {
  const [uid, setUid] = useState(users[4].id);
  const [role, setRole] = useState<TeamMember["role"]>("INTERVIEWER");

  const inTeam = team.map((t) => t.userId);
  const selectable = users.filter((u) => !inTeam.includes(u.id));

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Team</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-3 flex items-center gap-2">
            <select
              className="bg-background h-9 rounded-md border px-2"
              value={uid}
              onChange={(e) => setUid(Number(e.target.value))}
            >
              {selectable.map((u) => (
                <option
                  key={u.id}
                  value={u.id}
                >
                  {u.name} — {u.role}
                </option>
              ))}
            </select>
            <select
              className="bg-background h-9 rounded-md border px-2"
              value={role}
              onChange={(e) => setRole(e.target.value as TeamMember["role"])}
            >
              <option value="RECRUITER">Recruiter</option>
              <option value="HIRING_MANAGER">Hiring Manager</option>
              <option value="INTERVIEWER">Interviewer</option>
            </select>
            <Button onClick={() => onAdd(uid, role)}>
              <Plus className="mr-1.5 h-4 w-4" />
              Add
            </Button>
          </div>

          <div className="space-y-2">
            {team.map((t) => {
              const u = users.find((x) => x.id === t.userId)!;
              return (
                <div
                  key={t.userId}
                  className="flex items-center justify-between rounded-xl border p-3"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/placeholder.png" />
                      <AvatarFallback>{u.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{u.name}</div>
                      <div className="text-muted-foreground text-xs">
                        {t.role}
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary">{u.role}</Badge>
                </div>
              );
            })}
            {team.length === 0 && (
              <div className="text-muted-foreground rounded-xl border p-6 text-center text-sm">
                No members
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Approvals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {users
            .filter((u) => ["ADMIN", "HIRING_MANAGER"].includes(u.role))
            .map((u) => {
              const a = approvals.find((x) => x.approverId === u.id);
              return (
                <div
                  key={u.id}
                  className="flex items-center justify-between rounded-xl border p-3"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/placeholder.png" />
                      <AvatarFallback>{u.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{u.name}</div>
                      <div className="text-muted-foreground text-xs">
                        {a?.date ?? "—"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={a?.status === "APPROVED" ? "default" : "outline"}
                      size="sm"
                      onClick={() => onSet(u.id, "APPROVED")}
                    >
                      <Check className="mr-1 h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      variant={
                        a?.status === "REJECTED" ? "destructive" : "outline"
                      }
                      size="sm"
                      onClick={() => onSet(u.id, "REJECTED")}
                    >
                      <X className="mr-1 h-4 w-4" />
                      Reject
                    </Button>
                    <Badge variant="secondary">{a?.status ?? "PENDING"}</Badge>
                  </div>
                </div>
              );
            })}
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------ JD Editor ------------------------------ */

function JDEditor({
  html,
  onChange,
}: {
  html: string;
  onChange: (h: string) => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  function getRangeInside(): Range | null {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return null;
    const r = sel.getRangeAt(0);
    if (!ref.current) return null;
    const host = ref.current;
    const within =
      host.contains(r.startContainer) && host.contains(r.endContainer);
    return within ? r : null;
  }

  function surround(tag: keyof HTMLElementTagNameMap) {
    const range = getRangeInside();
    if (!range) return;
    try {
      const wrapper = document.createElement(tag);
      range.surroundContents(wrapper);
      onChange(ref.current!.innerHTML);
    } catch {
      const wrapper = document.createElement(tag);
      wrapper.textContent = range.toString();
      range.deleteContents();
      range.insertNode(wrapper);
      onChange(ref.current!.innerHTML);
    }
  }

  function makeList() {
    const range = getRangeInside();
    if (!range) return;
    const ul = document.createElement("ul");
    const li = document.createElement("li");
    li.textContent = range.toString() || "List item";
    ul.appendChild(li);
    range.deleteContents();
    range.insertNode(ul);
    onChange(ref.current!.innerHTML);
  }

  function makeLink() {
    const range = getRangeInside();
    if (!range) return;
    const url = window.prompt("Link URL") ?? "";
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.rel = "noreferrer noopener";
    a.target = "_blank";
    a.textContent = range.toString() || url;
    range.deleteContents();
    range.insertNode(a);
    onChange(ref.current!.innerHTML);
  }

  return (
    <div className="rounded-2xl border">
      <div className="flex items-center gap-2 border-b p-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => surround("strong")}
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => surround("em")}
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={makeList}
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => surround("h2")}
        >
          <Type className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={makeLink}
        >
          <LinkIcon className="h-4 w-4" />
        </Button>
        <div className="text-muted-foreground ml-auto text-xs">
          Rich text (Selection/Range API)
        </div>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        className="min-h-[240px] p-4 leading-7"
        onInput={(e) => onChange((e.target as HTMLDivElement).innerHTML)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

/* ------------------------------ Job Settings & Form ------------------------------ */

function JobSettings({
  job,
  onUpdate,
}: {
  job: Job;
  onUpdate: (patch: Partial<Job>) => void;
}) {
  const [local, setLocal] = useState<Job>(job);
  React.useEffect(() => setLocal(job), [job]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border p-4">
        <div className="grid gap-3">
          <div className="grid gap-1.5">
            <Label>Title</Label>
            <Input
              value={local.title}
              onChange={(e) => setLocal({ ...local, title: e.target.value })}
            />
          </div>
          <div className="grid gap-1.5">
            <Label>Department</Label>
            <Input
              value={local.department}
              onChange={(e) =>
                setLocal({ ...local, department: e.target.value })
              }
            />
          </div>
          <div className="grid gap-1.5">
            <Label>Location</Label>
            <Input
              value={local.location}
              onChange={(e) => setLocal({ ...local, location: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="grid gap-1.5">
              <Label>Salary From</Label>
              <Input
                type="number"
                value={local.salaryFrom ?? ""}
                onChange={(e) =>
                  setLocal({
                    ...local,
                    salaryFrom: Number(e.target.value) || null,
                  })
                }
              />
            </div>
            <div className="grid gap-1.5">
              <Label>Salary To</Label>
              <Input
                type="number"
                value={local.salaryTo ?? ""}
                onChange={(e) =>
                  setLocal({
                    ...local,
                    salaryTo: Number(e.target.value) || null,
                  })
                }
              />
            </div>
            <div className="grid gap-1.5">
              <Label>Currency</Label>
              <select
                className="bg-background h-9 rounded-md border px-2"
                value={local.currency}
                onChange={(e) =>
                  setLocal({ ...local, currency: e.target.value as Currency })
                }
              >
                <option value="USD">USD</option>
                <option value="VND">VND</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="grid gap-1.5">
              <Label>Status</Label>
              <select
                className="bg-background h-9 rounded-md border px-2"
                value={local.status}
                onChange={(e) =>
                  setLocal({ ...local, status: e.target.value as JobStatus })
                }
              >
                <option value="OPEN">OPEN</option>
                <option value="PAUSED">PAUSED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
            <div className="grid gap-1.5">
              <Label>Recruiter</Label>
              <select
                className="bg-background h-9 rounded-md border px-2"
                value={local.recruiterId ?? ""}
                onChange={(e) =>
                  setLocal({ ...local, recruiterId: Number(e.target.value) })
                }
              >
                {users
                  .filter((u) => u.role === "RECRUITER")
                  .map((u) => (
                    <option
                      key={u.id}
                      value={u.id}
                    >
                      {u.name}
                    </option>
                  ))}
              </select>
            </div>
            <div className="grid gap-1.5">
              <Label>Hiring Manager</Label>
              <select
                className="bg-background h-9 rounded-md border px-2"
                value={local.hiringManagerId ?? ""}
                onChange={(e) =>
                  setLocal({
                    ...local,
                    hiringManagerId: Number(e.target.value),
                  })
                }
              >
                {users
                  .filter((u) => u.role === "HIRING_MANAGER")
                  .map((u) => (
                    <option
                      key={u.id}
                      value={u.id}
                    >
                      {u.name}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label>Notes</Label>
            <Textarea placeholder="Internal notes…" />
          </div>

          <div className="pt-2">
            <Button onClick={() => onUpdate(local)}>Save Settings</Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border p-4">
        <CardTitle className="mb-2 text-base">Quick Preview</CardTitle>
        <Separator className="mb-3" />
        <div
          className="prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{
            __html: job.jdHtml ?? "<p>No JD yet.</p>",
          }}
        />
      </div>
    </div>
  );
}

function JobForm({
  onSubmit,
  submitLabel = "Save",
}: {
  onSubmit: (data: Partial<Job>) => void;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<Partial<Job>>({
    title: "",
    department: "",
    location: "",
    salaryFrom: undefined,
    salaryTo: undefined,
    currency: "USD",
    status: "OPEN",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-3"
    >
      <div className="grid gap-1.5">
        <Label>Title</Label>
        <Input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
      </div>
      <div className="grid gap-1.5">
        <Label>Department</Label>
        <Input
          required
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
        />
      </div>
      <div className="grid gap-1.5">
        <Label>Location</Label>
        <Input
          required
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="grid gap-1.5">
          <Label>Salary From</Label>
          <Input
            type="number"
            value={form.salaryFrom ?? ""}
            onChange={(e) =>
              setForm({
                ...form,
                salaryFrom: Number(e.target.value) || undefined,
              })
            }
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Salary To</Label>
          <Input
            type="number"
            value={form.salaryTo ?? ""}
            onChange={(e) =>
              setForm({
                ...form,
                salaryTo: Number(e.target.value) || undefined,
              })
            }
          />
        </div>
        <div className="grid gap-1.5">
          <Label>Currency</Label>
          <select
            className="bg-background h-9 rounded-md border px-2"
            value={form.currency}
            onChange={(e) =>
              setForm({ ...form, currency: e.target.value as Currency })
            }
          >
            <option value="USD">USD</option>
            <option value="VND">VND</option>
          </select>
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label>Status</Label>
        <select
          className="bg-background h-9 rounded-md border px-2"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value as JobStatus })
          }
        >
          <option value="OPEN">OPEN</option>
          <option value="PAUSED">PAUSED</option>
          <option value="CLOSED">CLOSED</option>
        </select>
      </div>
      <DialogFooter className="pt-2">
        <Button type="submit">{submitLabel}</Button>
      </DialogFooter>
    </form>
  );
}
