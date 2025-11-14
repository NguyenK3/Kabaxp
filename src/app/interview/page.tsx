// app/(interview)/interviews/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import useSWR from "swr";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import { toast } from "sonner";
import {
  createInterview,
  listInterviews,
} from "@/components/clients/interview/lib/api";
import {
  CreateInterviewDto,
  LocationType,
  PanelRole,
  StageType,
} from "@/components/clients/interview/lib/types";

export default function InterviewsPage() {
  const [appId, setAppId] = useState<string>("");
  const [stage, setStage] = useState<StageType | "ALL">("ALL");

  const { data, mutate, isLoading } = useSWR(["interviews", appId, stage], () =>
    listInterviews({
      applicationId: appId ? Number(appId) : undefined,
      stage: stage === "ALL" ? undefined : stage,
      page: 1,
      pageSize: 50,
    })
  );

  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<CreateInterviewDto>({
    applicationId: 101,
    jobPostId: 10,
    stageType: StageType.TECH,
    roundIndex: 1,
    durationMin: 60,
    timezone: "Asia/Ho_Chi_Minh",
    locationType: LocationType.REMOTE,
    anonymize: true,
    panel: [{ interviewerId: 201, role: PanelRole.LEAD, required: true }],
  });

  const onCreate = async () => {
    setCreating(true);
    try {
      const p = createInterview(form); // promise
      toast.promise(p, {
        loading: "Đang tạo buổi phỏng vấn…",
        success: (iv) => `Tạo thành công #${iv.id} – ${iv.stageType}`,
        error: "Tạo thất bại",
      });
      setOpen(false);
      mutate();
    } finally {
      setCreating(false);
    }
  };

  const stages = useMemo(() => Object.values(StageType), []);

  return (
    <div className="px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-wrap items-end gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Interviews</h1>
          <p className="text-muted-foreground">
            Quản lý toàn bộ vòng phỏng vấn
          </p>
        </div>
        <div className="ml-auto flex gap-3">
          <Input
            placeholder="Lọc theo Application ID"
            value={appId}
            onChange={(e) => setAppId(e.target.value)}
            className="w-56"
          />
          <Select
            value={stage}
            onValueChange={(v: any) => setStage(v)}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Tất cả</SelectItem>
              {stages.map((s) => (
                <SelectItem
                  key={s}
                  value={s}
                >
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog
            open={open}
            onOpenChange={setOpen}
          >
            <DialogTrigger asChild>
              <Button>Tạo phỏng vấn</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl">
              <DialogHeader>
                <DialogTitle>Tạo buổi phỏng vấn</DialogTitle>
                <DialogDescription>
                  Nhập thông tin cơ bản, panel, múi giờ…
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Application ID</Label>
                    <Input
                      type="number"
                      value={form.applicationId}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          applicationId: Number(e.target.value),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label>Job Post ID</Label>
                    <Input
                      type="number"
                      value={form.jobPostId ?? 0}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          jobPostId: Number(e.target.value),
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Stage</Label>
                    <Select
                      value={form.stageType}
                      onValueChange={(v: any) =>
                        setForm((f) => ({ ...f, stageType: v }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {stages.map((s) => (
                          <SelectItem
                            key={s}
                            value={s}
                          >
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Timezone</Label>
                    <Input
                      value={form.timezone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, timezone: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Select
                      value={form.locationType}
                      onValueChange={(v: any) =>
                        setForm((f) => ({ ...f, locationType: v }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="REMOTE">REMOTE</SelectItem>
                        <SelectItem value="ONSITE">ONSITE</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Card className="border-2 border-fuchsia-200">
                  <CardHeader>
                    <CardTitle>Panel</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {form.panel.map((p, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-3 gap-3"
                      >
                        <div>
                          <Label>Interviewer ID</Label>
                          <Input
                            type="number"
                            value={p.interviewerId}
                            onChange={(e) => {
                              const v = Number(e.target.value);
                              setForm((f) => ({
                                ...f,
                                panel: f.panel.map((x, i) =>
                                  i === idx
                                    ? {
                                        ...x,
                                        interviewerId: v,
                                      }
                                    : x
                                ),
                              }));
                            }}
                          />
                        </div>
                        <div>
                          <Label>Role</Label>
                          <Select
                            value={p.role}
                            onValueChange={(v: any) => {
                              setForm((f) => ({
                                ...f,
                                panel: f.panel.map((x, i) =>
                                  i === idx
                                    ? {
                                        ...x,
                                        role: v,
                                      }
                                    : x
                                ),
                              }));
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[
                                PanelRole.LEAD,
                                PanelRole.SCRIBE,
                                PanelRole.OBSERVER,
                              ].map((r) => (
                                <SelectItem
                                  key={r}
                                  value={r}
                                >
                                  {r}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end">
                          <Label className="sr-only">Required</Label>
                          <Button
                            type="button"
                            variant={p.required ? "default" : "outline"}
                            onClick={() =>
                              setForm((f) => ({
                                ...f,
                                panel: f.panel.map((x, i) =>
                                  i === idx
                                    ? {
                                        ...x,
                                        required: !x.required,
                                      }
                                    : x
                                ),
                              }))
                            }
                          >
                            {p.required ? "Required" : "Optional"}
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="secondary"
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          panel: [
                            ...f.panel,
                            {
                              interviewerId: 0,
                              role: PanelRole.SCRIBE,
                              required: true,
                            },
                          ],
                        }))
                      }
                    >
                      + Thêm interviewer
                    </Button>
                  </CardContent>
                </Card>
              </div>
              <DialogFooter>
                <Button
                  disabled={creating}
                  onClick={onCreate}
                >
                  Tạo
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      <Tabs
        defaultValue="grid"
        className="space-y-6"
      >
        <TabsList>
          <TabsTrigger value="grid">Dạng lưới</TabsTrigger>
          <TabsTrigger value="table">Bảng</TabsTrigger>
        </TabsList>

        <TabsContent value="grid">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(data ?? []).map((iv) => (
              <motion.div
                key={iv.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.01 }}
              >
                <Card className="border-2 border-indigo-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>
                        #{iv.id} • {iv.stageType}
                      </span>
                      <Badge variant="outline">{iv.status}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1 text-sm">
                    <div>
                      App #{iv.applicationId} – Job #{iv.jobPostId ?? "-"}
                    </div>
                    <div>
                      Time:{" "}
                      {iv.scheduledStart
                        ? new Date(iv.scheduledStart).toLocaleString()
                        : "—"}{" "}
                      →{" "}
                      {iv.scheduledEnd
                        ? new Date(iv.scheduledEnd).toLocaleString()
                        : "—"}
                    </div>
                    <div>TZ: {iv.timezone ?? "—"}</div>
                    <div className="pt-2">
                      <Link
                        href={`/interviews/${iv.id}`}
                        className="text-indigo-700 hover:underline"
                      >
                        Chi tiết & hành động →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="table">
          {/* Bảng đơn giản bằng shadcn Table (nếu bạn đã add), giữ ngắn gọn ở đây */}
          <div className="text-sm opacity-70">
            Tip: bạn có thể thêm Table shadcn để hiển thị dạng bảng mở rộng.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
