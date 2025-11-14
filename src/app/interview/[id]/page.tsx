// app/(interview)/interviews/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  addNote,
  listFeedback,
  scheduleInterview,
  submitFeedback,
  updateConsent,
} from "@/components/clients/interview/lib/api";
import {
  Decision,
  Interview,
  MeetingProvider,
  NoteDto,
} from "@/components/clients/interview/lib/types";
import { toast } from "sonner";

function useInterview(id: number) {
  const { data, mutate } = useSWR<Interview>(
    `/interview/${id}`,
    async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:3000"}/interview?` +
          new URLSearchParams({
            applicationId: "dummy",
            page: "1",
            pageSize: "1",
          })
      );
      // (chỉ mock; thực tế bạn có thể thêm endpoint GET /interview/:id, ở đây tập trung UI)
      return {} as any;
    },
    { revalidateOnFocus: false }
  );
  return { interview: data, mutate };
}

export default function InterviewDetail({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  const [start, setStart] = useState<string>("");
  const [end, setEnd] = useState<string>("");
  const [provider, setProvider] = useState<MeetingProvider>(
    MeetingProvider.GOOGLE_MEET
  );
  const [note, setNote] = useState<NoteDto>({
    content: "",
    visibility: "INTERNAL",
  });
  const [rec, setRec] = useState(false);
  const [overall, setOverall] = useState(4);
  const [reason, setReason] = useState("");
  const [recommendation, setRecommendation] = useState<Decision>(Decision.YES);

  const { data: fb, mutate: refetchFb } = useSWR(
    `/interview/${id}/feedback`,
    () => listFeedback(id)
  );

  const onSchedule = async () => {
    toast.promise(
      scheduleInterview(id, {
        scheduledStart: start,
        scheduledEnd: end,
        provider,
        createCalendarEvent: true,
      }),
      {
        loading: "Đang tạo lịch & link họp…",
        success: (updated) =>
          `Đã lên lịch (${updated.meetingLink ?? "link sẽ cập nhật"})`,
        error: "Lỗi schedule",
      }
    );
  };

  const onAddNote = async () => {
    try {
      await addNote(id, note);
      setNote({ content: "", visibility: "INTERNAL" });
      toast.success("Đã lưu ghi chú");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      toast.error("Lỗi ghi chú", { description: msg });
    }
  };

  const onConsent = async () => {
    toast.promise(updateConsent(id, rec), {
      loading: "Đang cập nhật consent…",
      success: "Đã cập nhật consent",
      error: "Lỗi consent",
    });
  };

  const onSubmitFeedback = async () => {
    toast.promise(
      submitFeedback(id, {
        overall,
        ratings: {
          problem_solving: overall,
          system_design: Math.max(1, overall - 1),
        },
        reasons: reason,
        recommendation,
        submit: true,
      }),
      {
        loading: "Đang nộp feedback…",
        success: "Đã nộp feedback",
        error: "Lỗi feedback",
      }
    );
    refetchFb();
  };

  return (
    <div className="px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold tracking-tight">Interview #{id}</h1>
        <p className="text-muted-foreground">
          Chi tiết – Schedule • Kit • Notes • Feedback
        </p>
      </motion.div>

      <Tabs
        defaultValue="overview"
        className="mt-6 space-y-6"
      >
        <TabsList className="bg-white/50">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="kit">Interview Kit</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card className="border-2 border-rose-200">
            <CardHeader>
              <CardTitle>Tổng quan</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <p>
                Thông tin cơ bản, trạng thái, meeting link, timeline… (gắn dữ
                liệu thực tế nếu có GET /interview/:id)
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card className="border-2 border-indigo-200">
            <CardHeader>
              <CardTitle>Lên lịch & Link họp</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label>Bắt đầu (ISO)</Label>
                  <Input
                    placeholder="2025-11-09T14:00:00+07:00"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Kết thúc (ISO)</Label>
                  <Input
                    placeholder="2025-11-09T15:00:00+07:00"
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Provider</Label>
                  <Select
                    value={provider}
                    onValueChange={(v: any) => setProvider(v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(MeetingProvider).map((p) => (
                        <SelectItem
                          key={p}
                          value={p}
                        >
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={onSchedule}>Tạo lịch + Link</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kit">
          <Card className="border-2 border-fuchsia-200">
            <CardHeader>
              <CardTitle>Interview Kit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                Hiển thị snapshot JD/CV ẩn PII, rubric, question list, fairness
                checklist.
              </p>
              <p>
                (Server đang lưu `kitSnapshotJson` sau khi schedule; FE render
                theo cấu trúc JSON đó.)
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes">
          <Card className="border-2 border-emerald-200">
            <CardHeader>
              <CardTitle>Ghi chú</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label>Nội dung</Label>
                <Textarea
                  value={note.content}
                  onChange={(e) =>
                    setNote((n) => ({ ...n, content: e.target.value }))
                  }
                />
              </div>
              <div className="flex items-center gap-3">
                <Button onClick={onAddNote}>Lưu ghi chú</Button>
                <span className="text-muted-foreground text-sm">
                  Có thể đính timestamp (s, optional)
                </span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback">
          <Card className="border-2 border-amber-200">
            <CardHeader>
              <CardTitle>Chấm điểm & Nộp feedback</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label>Overall (1..5)</Label>
                  <Input
                    type="number"
                    value={overall}
                    min={1}
                    max={5}
                    onChange={(e) => setOverall(Number(e.target.value))}
                  />
                </div>
                <div>
                  <Label>Recommendation</Label>
                  <Select
                    value={recommendation}
                    onValueChange={(v: any) => setRecommendation(v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(Decision).map((d) => (
                        <SelectItem
                          key={d}
                          value={d}
                        >
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button onClick={onSubmitFeedback}>Submit</Button>
                </div>
              </div>
              <div>
                <Label>Lý do</Label>
                <Textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <div className="pt-4">
                <h4 className="mb-2 font-semibold">Feedback đã nộp</h4>
                <pre className="rounded-md bg-white/60 p-3 text-xs">
                  {JSON.stringify(fb, null, 2)}
                </pre>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Switch
                  id="rec"
                  checked={rec}
                  onCheckedChange={setRec}
                />
                <Label htmlFor="rec">Đồng ý ghi hình/ghi âm</Label>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={onConsent}
                >
                  Cập nhật consent
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
