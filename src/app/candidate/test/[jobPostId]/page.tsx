"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/components/admins/interviews/api"; // đã có sẵn api wrapper :contentReference[oaicite:3]{index=3}

// Với Next mới, params là Promise<{ jobPostId: string }>
type TestPageParams = Promise<{ jobPostId: string }>;

export default function TestTakingPage({ params }: { params: TestPageParams }) {
  // Unwrap params bằng React.use(...) theo khuyến nghị Next
  const { jobPostId: jobPostIdRaw } = React.use(params);
  const jobPostId = Number(jobPostIdRaw);

  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [testInfo, setTestInfo] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 phút

  console.log("jobPostId", jobPostId);

  // Hàm submit dùng useCallback để reference ổn định (fix eslint deps)
  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await api.post(`/applications/${jobPostId}/assessment-test/submit`, {
        answers,
        completedAt: new Date().toISOString(),
        // nếu muốn gửi score tạm tính thì thêm: score: 80
      });

      localStorage.setItem(`assessment_completed_${jobPostId}`, "true");
      alert("Nộp bài thành công!");
      localStorage.removeItem(`test_${jobPostId}`);
      // TODO: chỉnh URL này cho đúng route Interview Hub của bạn
      router.push(`/candidate/interview-hub`);
    } catch (e) {
      console.error(e);
      alert("Nộp bài thất bại. Vui lòng thử lại.");
      setSubmitting(false);
    }
  }, [answers, jobPostId, router, submitting]);

  // Tải dữ liệu test + câu hỏi
  useEffect(() => {
    (async () => {
      try {
        const test = await api.get(
          `/applications/${jobPostId}/assessment-test`
        );
        if (!test) {
          alert("Chưa có bài test cho job này.");
          router.push("/candidate/interview-hub");
          return;
        }
        console.log("test", test);
        setTestInfo(test);

        // Lấy câu hỏi từ bank
        const bank = await api.get(`/question-banks/${test.questionBankId}`);
        console.log(bank);

        if (!bank || !bank.questions || bank.questions.length === 0) {
          alert("Question bank không tồn tại hoặc không có câu hỏi.");
          router.push("/candidate/interview-hub");
          return;
        }

        setQuestions(bank.questions);

        // Load draft answer từ localStorage
        const draft = JSON.parse(
          localStorage.getItem(`test_${jobPostId}`) || "{}"
        );
        setAnswers(draft);

        setLoading(false);
      } catch (e) {
        console.error(e);
        alert("Không thể tải bài test.");
        router.push("/candidate/interview-hub");
      }
    })();
  }, [jobPostId, router]);

  // Tự lưu tạm câu trả lời
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(`test_${jobPostId}`, JSON.stringify(answers));
    }
  }, [answers, jobPostId, loading]);

  // Timer countdown – auto submit khi hết giờ
  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          handleSubmit(); // auto submit khi hết giờ
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [handleSubmit]);

  if (loading) return <div className="p-10 text-lg">Đang tải bài test...</div>;
  if (!questions.length)
    return <div className="p-10 text-lg">Không có câu hỏi trong bank.</div>;

  const q = questions[current];

  return (
    <div className="flex h-screen w-full">
      {/* LEFT SIDEBAR */}
      <div className="flex w-64 flex-col border-r bg-gray-50 p-4">
        <h2 className="mb-3 font-semibold">Danh sách câu hỏi</h2>
        <div className="flex-1 space-y-2 overflow-y-auto">
          {questions.map((item, i) => (
            <button
              key={item.id}
              className={`w-full rounded px-3 py-2 text-left ${
                current === i ? "bg-blue-600 text-white" : "border bg-white"
              }`}
              onClick={() => setCurrent(i)}
            >
              Câu {i + 1}
            </button>
          ))}
        </div>

        {/* TIMER */}
        <div className="mt-4 text-center font-semibold text-red-600">
          {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
        </div>

        <Button
          className="mt-4 w-full"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? "Đang nộp..." : "Nộp bài"}
        </Button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-y-auto p-8">
        <h1 className="mb-4 text-xl font-bold">Câu {current + 1}</h1>
        <p className="mb-6 whitespace-pre-line text-lg">{q.text}</p>

        <Textarea
          className="min-h-[200px]"
          value={answers[q.id] || ""}
          onChange={(e) =>
            setAnswers((s) => ({ ...s, [q.id]: e.target.value }))
          }
        />
      </div>
    </div>
  );
}
