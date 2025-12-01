// app/(cv)/TemplateTwo.tsx
"use client";

import Head from "next/head";
import React, {
  useMemo,
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ControlPanel from "@/components/cv/control-panel";
import EditableBlock from "@/components/cv/editable-block";
import Topbar from "@/components/cv/topbar";
import { useHistory } from "@/components/cv/useHistory";
import DesignFontPanel from "@/components/cv/design-font-panel";
import LayoutPanel from "@/components/cv/layout-panel";
import {
  Building2,
  Calendar,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { CVData, renderCVToBlob } from "@/components/cv/CVDocument";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

type AiCvDesignOutput = {
  themeColor: string;
  fontFamily:
    | "Be Vietnam Pro"
    | "Inter"
    | "Roboto"
    | "Open Sans"
    | "Merriweather";
  fontSizePx: number;
  lineHeight: number;
  bgId: 0 | 1 | 2;
  leftOrder: LeftSectionKey[];
  rightOrder: RightSectionKey[];
  displayName?: string;
  description?: string;
};

type AiCvContentOutput = {
  fullName?: string;
  title?: string;
  objective?: string;
  contact?: {
    phone?: string;
    birthday?: string;
    email?: string;
    facebook?: string;
    address?: string;
    extra?: { label: string; value: string }[];
  };
  educations?: {
    major: string;
    start: string;
    end: string;
    school: string;
    desc: string;
  }[];
  skills?: {
    name: string;
    level: Level; // "Cơ bản" | "Trung bình" | "Tốt" | "Thành thạo"
  }[];
  interests?: string[];
  references?: { text: string }[];
  experiences?: {
    role: string;
    start: string;
    end: string;
    company: string;
    desc: string;
  }[];
  projects?: {
    role: string;
    name: string;
    start: string;
    end: string;
    desc: string;
  }[];
  awards?: { time: string; title: string }[];
  certs?: { time: string; name: string }[];
  activities?: {
    role: string;
    org: string;
    start: string;
    end: string;
    desc: string;
  }[];
};

/* ===== Helpers (màu, font, nền) ===== */
const fontStack = (name: string) =>
  `${name.includes(" ") ? `"${name}"` : name}, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"`;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function shadeHex(hex: string, percent: number) {
  const h = hex.replace("#", "");
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const num = parseInt(v, 16);
  const r = Math.round(clamp(((num >> 16) & 255) * (1 + percent), 0, 255));
  const g = Math.round(clamp(((num >> 8) & 255) * (1 + percent), 0, 255));
  const b = Math.round(clamp((num & 255) * (1 + percent), 0, 255));
  const toHex = (x: number) => x.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgba(hex: string, a: number) {
  const h = hex.replace("#", "");
  const v =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(v, 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/** Nền nhẹ cho CV (dựa theo themeColor) */
function backgroundFor(id: number | string | null, color: string) {
  if (id === 0 || id === null) return undefined;
  const c1 = rgba(color, 0.12);
  const c2 = rgba(color, 0.06);
  switch (Number(id)) {
    case 1:
      return `radial-gradient(1200px 400px at 100% 0%, ${c1}, transparent),
              radial-gradient(600px 300px at 0% 100%, ${c2}, transparent)`;
    case 2:
      return `linear-gradient(135deg, ${c2}, transparent 60%)`;
    default:
      return `radial-gradient(800px 300px at 50% -10%, ${c1}, transparent)`;
  }
}

/* ===== Types ===== */
const levels = ["Cơ bản", "Trung bình", "Tốt", "Thành thạo"] as const;
type Level = (typeof levels)[number];

type ContactKey = "phone" | "birthday" | "email" | "facebook" | "address";
type Contact = Record<ContactKey, string>;
type ExtraContact = { id: string; label: string; value: string };
type EducationItem = {
  id: string;
  major: string;
  start: string;
  end: string;
  school: string;
  desc: string;
};
type Exp = {
  id: string;
  role: string;
  start: string;
  end: string;
  company: string;
  desc: string;
};
type Project = {
  id: string;
  role: string;
  name: string;
  start: string;
  end: string;
  desc: string;
};
type Award = { id: string; time: string; title: string };
type Cert = { id: string; time: string; name: string };
type Activity = {
  id: string;
  role: string;
  org: string;
  start: string;
  end: string;
  desc: string;
};
type Skill = { id: string; name: string; level: Level };
type Interest = { id: string; name: string };
type ReferenceItem = { id: string; text: string };

/** Cột trái đã thêm certs/awards để kéo-thả đúng theo panel */
type LeftSectionKey =
  | "contact"
  | "education"
  | "skills"
  | "certs"
  | "awards"
  | "reference"
  | "interests";
type RightSectionKey =
  | "objective"
  | "experiences"
  | "awards"
  | "projects"
  | "certs"
  | "activities";

/* ============================================================
   TEMPLATE TWO
   ============================================================ */
export default function TemplateTwoPage() {
  /* ===== Data state ===== */
  const [fullName, setFullName] = useState("Trần Ngọc Anh");
  const [title, setTitle] = useState("Kế toán viên");

  const [contact, setContact] = useState<Contact>({
    phone: "0123 456 789",
    birthday: "06/12/1998",
    email: "hotro@topcv.vn",
    facebook: "be.net/tencuban",
    address: "Ba Đình, Hà Nội",
  });
  const [contactOrder, setContactOrder] = useState<ContactKey[]>([
    "phone",
    "birthday",
    "email",
    "facebook",
    "address",
  ]);
  const [extraContacts, setExtraContacts] = useState<ExtraContact[]>([]);

  const [educations, setEducations] = useState<EducationItem[]>([
    {
      id: "edu1",
      major: "Đại học TopCV",
      start: "2016 - 2020",
      end: "",
      school: "Chuyên ngành: Kế toán – Tốt nghiệp: Giỏi",
      desc: "",
    },
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    { id: "s1", name: "Kỹ năng giao tiếp", level: "Tốt" },
    { id: "s2", name: "Kỹ năng giải quyết vấn đề", level: "Tốt" },
    { id: "s3", name: "Kỹ năng làm việc độc lập", level: "Tốt" },
  ]);

  const [interests, setInterests] = useState<Interest[]>([
    { id: "i1", name: "Nghe nhạc" },
    { id: "i2", name: "Trekking" },
  ]);

  const [references, setReferences] = useState<ReferenceItem[]>([
    {
      id: "r1",
      text: "Thông tin người tham chiếu bao gồm chức vụ và thông tin liên hệ",
    },
  ]);

  const [objective, setObjective] = useState(
    "Hơn 3 năm kinh nghiệm làm công việc kế toán tại các công ty..."
  );

  const [experiences, setExperiences] = useState<Exp[]>([
    {
      id: "e1",
      role: "Kế toán tổng hợp",
      start: "2022 – Nay",
      end: "",
      company: "SVT Investment & Development Co., Ltd",
      desc: "Tiếp nhận, kiểm tra tính chính xác…",
    },
    {
      id: "e2",
      role: "Kế toán nội bộ",
      start: "2020 – 2022",
      end: "",
      company: "MW Construction and Trading JSC",
      desc: "Kiểm soát các hoạt động kế toán…",
    },
  ]);

  const [projects, setProjects] = useState<Project[]>([
    {
      id: "p1",
      role: "Triển khai phần mềm kế toán nội bộ",
      name: "SVT Investment & Development Co., Ltd (2023 – 2023)",
      start: "",
      end: "",
      desc: "Phối hợp phòng CNTT và Kế toán…",
    },
  ]);

  const [awards, setAwards] = useState<Award[]>([
    { id: "a1", time: "2021", title: "Employee of the Year Award" },
  ]);
  const [certs, setCerts] = useState<Cert[]>([
    {
      id: "c1",
      time: "2022",
      name: "Chứng chỉ ACCA (Chartered Certified Accountants)",
    },
    {
      id: "c2",
      time: "2021",
      name: "Chứng chỉ CIA (Certified Internal Auditor)",
    },
  ]);
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "h1",
      role: "Thành viên",
      org: "CLB Kế toán Kiểm toán (AAC) – HVNN",
      start: "6/2019",
      end: "3/2021",
      desc: "Tham gia tổ chức sự kiện…",
    },
  ]);

  /** Liên kết bố cục cột trái qua panel */
  const [leftOrder, setLeftOrder] = useState<LeftSectionKey[]>([
    "contact",
    "education",
    "skills",
    "certs",
    "awards",
    "reference",
    "interests",
  ]);
  const [rightOrder, setRightOrder] = useState<RightSectionKey[]>([
    "objective",
    "experiences",
    "projects",
    "activities",
  ]);

  /* ===== Thiết kế & bố cục ===== */
  const [themeColor, setThemeColor] = useState("#B46660");
  const [fontFamily, setFontFamily] = useState("Be Vietnam Pro");
  const [fontSizePx, setFontSizePx] = useState(16);
  const [lineHeight, setLineHeight] = useState(1.6);
  const [bgId, setBgId] = useState<number | string | null>(0);

  const [designPrompt, setDesignPrompt] = useState("");
  const [contentPrompt, setContentPrompt] = useState("");

  async function handleAiDesign() {
    if (!designPrompt.trim()) return;

    const res = await fetch(`${API_BASE}/ai-cv/design-template`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        description: designPrompt,
        styleHint: "corporate", // có thể cho user chọn
        language: "vi",
      }),
    });

    if (!res.ok) {
      console.error("AI design-template failed", await res.text());
      return;
    }

    const data: AiCvDesignOutput = await res.json();

    // Ánh xạ ra state thiết kế
    setThemeColor(
      data.themeColor.startsWith("#") ? data.themeColor : `#${data.themeColor}`
    );
    setFontFamily(data.fontFamily);
    setFontSizePx(data.fontSizePx);
    setLineHeight(data.lineHeight);
    setBgId(data.bgId);

    // Right: mapping 1-1 (TemplateTwo rightOrder giống schema backend)
    setRightOrder(data.rightOrder as RightSectionKey[]);

    // Left: AI chỉ biết contact/education/skills/interests/reference.
    // TemplateTwo còn có certs, awards -> giữ lại và append vào cuối.
    setLeftOrder((prev) => {
      const baseKeys: LeftSectionKey[] = [
        "contact",
        "education",
        "skills",
        "interests",
        "reference",
      ];
      const main = data.leftOrder.filter((k): k is LeftSectionKey =>
        baseKeys.includes(k as LeftSectionKey)
      );
      const extras = prev.filter((k) => k === "certs" || k === "awards");
      const merged: LeftSectionKey[] = [
        ...main,
        ...extras.filter((k) => !main.includes(k)),
      ];
      return merged;
    });
  }

  async function handleAiFillContent() {
    if (!contentPrompt.trim()) return;

    const res = await fetch(`${API_BASE}/ai-cv/fill-content`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: contentPrompt }),
    });

    if (!res.ok) {
      console.error("AI fill-content failed", await res.text());
      return;
    }

    const data: AiCvContentOutput = await res.json();

    // ===== Thông tin chung =====
    if (data.fullName) setFullName(data.fullName);
    if (data.title) setTitle(data.title);
    if (data.objective) setObjective(data.objective);

    // ===== Liên hệ =====
    if (data.contact) {
      setContact((prev) => ({
        phone: data.contact?.phone ?? prev.phone,
        birthday: data.contact?.birthday ?? prev.birthday,
        email: data.contact?.email ?? prev.email,
        facebook: data.contact?.facebook ?? prev.facebook,
        address: data.contact?.address ?? prev.address,
      }));

      if (data.contact.extra && data.contact.extra.length) {
        setExtraContacts(
          data.contact.extra.map((e) => ({
            id: mkId("ect"),
            label: e.label,
            value: e.value,
          }))
        );
      }
    }

    // ===== Học vấn =====
    if (data.educations && data.educations.length) {
      setEducations(
        data.educations.map((ed) => ({
          id: mkId("edu"),
          major: ed.major,
          start: ed.start,
          end: ed.end,
          school: ed.school,
          desc: ed.desc,
        }))
      );
    }

    // ===== Kỹ năng =====
    if (data.skills && data.skills.length) {
      setSkills(
        data.skills.map((s) => ({
          id: mkId("s"),
          name: s.name,
          level: levels.includes(s.level) ? s.level : "Trung bình",
        }))
      );
    }

    // ===== Sở thích =====
    if (data.interests && data.interests.length) {
      setInterests(
        data.interests.map((name) => ({
          id: mkId("i"),
          name,
        }))
      );
    }

    // ===== Người giới thiệu =====
    if (data.references && data.references.length) {
      setReferences(
        data.references.map((r) => ({
          id: mkId("ref"),
          text: r.text,
        }))
      );
    }

    // ===== Kinh nghiệm =====
    if (data.experiences && data.experiences.length) {
      setExperiences(
        data.experiences.map((ex) => ({
          id: mkId("e"),
          role: ex.role,
          start: ex.start,
          end: ex.end,
          company: ex.company,
          desc: ex.desc,
        }))
      );
    }

    // ===== Dự án =====
    if (data.projects && data.projects.length) {
      setProjects(
        data.projects.map((pj) => ({
          id: mkId("p"),
          role: pj.role,
          name: pj.name,
          start: pj.start,
          end: pj.end,
          desc: pj.desc,
        }))
      );
    }

    // ===== Giải thưởng =====
    if (data.awards && data.awards.length) {
      setAwards(
        data.awards.map((aw) => ({
          id: mkId("a"),
          time: aw.time,
          title: aw.title,
        }))
      );
    }

    // ===== Chứng chỉ =====
    if (data.certs && data.certs.length) {
      setCerts(
        data.certs.map((cc) => ({
          id: mkId("c"),
          time: cc.time,
          name: cc.name,
        }))
      );
    }

    // ===== Hoạt động =====
    if (data.activities && data.activities.length) {
      setActivities(
        data.activities.map((ac) => ({
          id: mkId("h"),
          role: ac.role,
          org: ac.org,
          start: ac.start,
          end: ac.end,
          desc: ac.desc,
        }))
      );
    }
  }

  // Panel trái: Control | Design | Layout
  const [leftPanel, setLeftPanel] = useState<"control" | "design" | "layout">(
    "control"
  );

  /* ===== Topbar & history ===== */
  const [docTitle, setDocTitle] = useState("CV chưa đặt tên");
  const history = useHistory<any>(60);

  // Snapshot cho history
  const snapshot = useMemo(
    () => () => ({
      docTitle,
      themeColor,
      fontFamily,
      fontSizePx,
      lineHeight,
      bgId,
      leftOrder,
      rightOrder,
    }),
    [
      docTitle,
      themeColor,
      fontFamily,
      fontSizePx,
      lineHeight,
      bgId,
      leftOrder,
      rightOrder,
    ]
  );

  // Tránh loop khi record
  const recordRef = useRef(history.record);
  useEffect(() => {
    recordRef.current = history.record;
  }, [history.record]);
  useEffect(() => {
    recordRef.current(snapshot());
  }, [snapshot]);

  const handleUndo = () => history.undo();
  const handleRedo = () => history.redo();

  /* ===== Ảnh ===== */
  const [photo, setPhoto] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const pickPhoto = () => fileRef.current?.click();
  const onPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setPhoto(String(r.result));
    r.readAsDataURL(f);
  };
  const clearPhoto = () => {
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  /* ===== Utils ===== */
  const mkId = (p = "x") => `${p}_${Math.random().toString(36).slice(2, 9)}`;
  const swap = <T,>(a: T[], i: number, j: number) => {
    const b = a.slice();
    [b[i], b[j]] = [b[j], b[i]];
    return b;
  };
  const moveUp = <T,>(a: T[], i: number) => (i > 0 ? swap(a, i, i - 1) : a);
  const moveDown = <T,>(a: T[], i: number) =>
    i < a.length - 1 ? swap(a, i, i + 1) : a;

  const isRightList = (
    k: RightSectionKey
  ): k is Exclude<RightSectionKey, "objective"> => k !== "objective";

  const labelForKey = (key: ContactKey) =>
    key === "phone"
      ? "SĐT"
      : key === "birthday"
        ? "Ngày sinh"
        : key === "email"
          ? "Email"
          : key === "facebook"
            ? "Website / Mạng xã hội"
            : "Địa chỉ";

  const iconForKey = (key: ContactKey) =>
    key === "phone"
      ? Phone
      : key === "birthday"
        ? Calendar
        : key === "email"
          ? Mail
          : key === "facebook"
            ? Globe
            : MapPin;

  const labelForLeft = (k: LeftSectionKey) =>
    k === "contact"
      ? "Thông tin cá nhân"
      : k === "education"
        ? "Học vấn"
        : k === "skills"
          ? "Kỹ năng"
          : k === "certs"
            ? "Chứng chỉ"
            : k === "awards"
              ? "Danh hiệu & Giải thưởng"
              : k === "interests"
                ? "Sở thích"
                : "Người giới thiệu";

  const labelForRight = (k: RightSectionKey) =>
    k === "objective"
      ? "Mục tiêu nghề nghiệp"
      : k === "experiences"
        ? "Kinh nghiệm làm việc"
        : k === "awards"
          ? "Danh hiệu & giải thưởng"
          : k === "projects"
            ? "Dự án"
            : k === "certs"
              ? "Chứng chỉ"
              : "Hoạt động";

  /* ---------- Add item theo section ---------- */
  function handleAdd(k: LeftSectionKey | RightSectionKey) {
    switch (k) {
      case "education":
        setEducations((x) => [
          ...x,
          {
            id: mkId("edu"),
            major: "Đại học / Chuyên ngành",
            start: "Bắt đầu",
            end: "Kết thúc",
            school: "Trường",
            desc: "",
          },
        ]);
        return;
      case "skills":
        setSkills((x) => [
          ...x,
          { id: mkId("s"), name: "Kỹ năng", level: "Trung bình" },
        ]);
        return;
      case "interests":
        setInterests((x) => [...x, { id: mkId("i"), name: "Sở thích" }]);
        return;
      case "reference":
        setReferences((x) => [
          ...x,
          { id: mkId("r"), text: "Tên - Chức vụ - Liên hệ" },
        ]);
        return;
      case "experiences":
        setExperiences((x) => [
          ...x,
          {
            id: mkId("e"),
            role: "Chức danh",
            start: "",
            end: "",
            company: "Công ty",
            desc: "",
          },
        ]);
        return;
      case "projects":
        setProjects((x) => [
          ...x,
          {
            id: mkId("p"),
            role: "Vai trò",
            name: "Tên dự án",
            start: "",
            end: "",
            desc: "",
          },
        ]);
        return;
      case "awards":
        setAwards((x) => [
          ...x,
          { id: mkId("a"), time: "Năm", title: "Tên giải thưởng" },
        ]);
        return;
      case "certs":
        setCerts((x) => [
          ...x,
          { id: mkId("c"), time: "Năm", name: "Tên chứng chỉ" },
        ]);
        return;
      default:
        return;
    }
  }

  /* ---------- Collect dữ liệu để export/PDF ---------- */
  function collectCvData(): CVData {
    return {
      fullName,
      title,
      avatarDataUrl: photo,
      themeColor,
      contact: {
        ...contact,
        extra: extraContacts.map((e) => ({ label: e.label, value: e.value })),
      },
      educations,
      skills: skills.map((s) => ({ name: s.name, level: s.level })),
      interests: interests.map((i) => i.name),
      references: references.map((r) => ({ text: r.text })),
      objective,
      experiences,
      awards,
      projects,
      certs,
      activities,
    };
  }

  /* ===== Header autosize (tên & chức danh) ===== */
  const nameRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLTextAreaElement>(null);
  const autoGrow = (el?: HTMLTextAreaElement | null) => {
    if (!el) return;
    el.style.height = "0px";
    el.style.height = el.scrollHeight + "px";
  };
  useEffect(() => {
    autoGrow(nameRef.current);
    autoGrow(titleRef.current);
  }, []);

  // Auto fit font-size cho TÊN (tối đa 2 dòng)
  const nameContainerRef = useRef<HTMLDivElement>(null);
  const [nameSize, setNameSize] = useState(56); // px
  const [nameScale, setNameScale] = useState(0.5);
  const namePx = Math.round(nameSize * nameScale);
  const fitName = useCallback(() => {
    const container = nameContainerRef.current;
    if (!container) return;
    const width = container.clientWidth || 700;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const family = fontStack(fontFamily);
    const text = (fullName || "").trim();
    if (!text) return;

    // Fit tối đa 2 dòng, size trong [28..76]
    let lo = Math.max(28, Math.round(fontSizePx * 2));
    let hi = Math.max(lo + 16, 76);
    let best = 40;

    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      ctx.font = `800 ${mid}px ${family}`;
      const w = ctx.measureText(text).width;
      const lines = Math.ceil(w / width);
      if (lines <= 2) {
        best = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    setNameSize(best);
  }, [fullName, fontFamily, fontSizePx]);

  useEffect(() => {
    const ro = new ResizeObserver(() => fitName());
    const el = nameContainerRef.current;
    if (el) ro.observe(el);
    fitName();
    return () => ro.disconnect();
  }, [fitName]);

  /* ========== PREVIEW overlay (giống TemplateStandard) ========== */
  const [preview, setPreview] = useState(false);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const previewWrapRef = useRef<HTMLDivElement>(null);

  // chuyển cây DOM đang edit -> HTML tĩnh đẹp để in
  function snapshotStaticHtml(root: HTMLElement) {
    const cloned = root.cloneNode(true) as HTMLElement;

    // bỏ toolbar / nút edit
    cloned
      .querySelectorAll(
        "[data-editable-toolbar], .editable-toolbar, .eb-toolbar, [data-eb-toolbar], .edit-only, [data-edit-only='true']"
      )
      .forEach((n) => n.remove());

    const strip = (cls: string) =>
      cls
        .replace(/\b(border[^\s]*|ring[^\s]*|bg-[^\s]+|shadow[^\s]*)\b/g, "")
        .replace(/\s+/g, " ")
        .trim();

    // TEXTAREA <ul><li>...</li></ul> (mỗi dòng = 1 bullet)
    cloned.querySelectorAll("textarea").forEach((el) => {
      const ta = el as HTMLTextAreaElement;
      const raw0 = (ta.value ?? ta.placeholder ?? "").trim();

      // Chuẩn hoá newline về "\n"
      const raw = raw0.replace(/\r\n?|\u2028|\u2029/g, "\n");

      // Hiểu các mode: "", "true", "lines" => lines; "sentences" => sentences
      const bullets = (ta.dataset.bullets ?? "").toLowerCase();
      const hasLineBreak = /\n/.test(raw);

      const byLines = raw
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const bySentences = raw
        .split(/(?<=[.!?…])\s+/u)
        .map((s) => s.trim())
        .filter(Boolean);

      // NEW: nếu yêu cầu "none" hoặc là ô tên (.cv-name) thì render block thuần
      // ⬇️  Tên: luôn render block, KHÔNG bullet
      if (bullets === "none" || ta.classList.contains("cv-name")) {
        const cs = getComputedStyle(ta as HTMLElement);
        const div = document.createElement("div");
        const isName = (ta as HTMLElement).classList.contains("cv-name");
        div.textContent = raw;
        // copy style tuyệt đối – không phụ thuộc CSS var nữa
        div.style.fontFamily = cs.fontFamily;
        // div.style.fontSize = cs.fontSize; // ví dụ: "72px"
        if (!isName) div.style.fontSize = cs.fontSize;
        div.style.fontWeight = cs.fontWeight; // "800"
        div.style.lineHeight = cs.lineHeight;
        div.style.letterSpacing = cs.letterSpacing;
        div.style.color = cs.color;
        div.style.whiteSpace = "pre-wrap";
        div.style.display = "block";

        // giữ lại các class “an toàn”
        const strip = (cls: string) =>
          cls
            .replace(
              /\b(border[^\s]*|ring[^\s]*|bg-[^\s]+|shadow[^\s]*)\b/g,
              ""
            )
            .replace(/\s+/g, " ")
            .trim();
        div.className = strip((ta as HTMLElement).className);

        ta.replaceWith(div);
        return;
      }

      const items =
        hasLineBreak ||
        bullets === "" ||
        bullets === "true" ||
        bullets === "lines"
          ? byLines
          : bullets === "sentences"
            ? bySentences
            : byLines;

      const cs = getComputedStyle(ta as HTMLElement);
      const ul = document.createElement("ul");
      ul.className = strip((ta as HTMLElement).className) + " preview-ul";
      ul.style.font = cs.font;
      ul.style.color = cs.color;
      ul.style.display = "block"; // ✅ chống dính class flex/grid còn sót
      for (const text of items) {
        const li = document.createElement("li");
        li.textContent = text.replace(/^\s*(?:[-*•]|\d+\.)\s*/, "");
        li.style.display = "list-item"; // ✅ chắc chắn xuống dòng
        li.style.whiteSpace = "normal";
        ul.appendChild(li);
      }
      ta.replaceWith(ul);
    });

    // INPUT/SELECT -> <span>
    cloned.querySelectorAll("input, select").forEach((el: Element) => {
      const span = document.createElement("span");
      let text = "";
      if (el instanceof HTMLInputElement)
        text = el.value || el.placeholder || "";
      else if (el instanceof HTMLSelectElement) {
        const opt = el.selectedOptions?.[0];
        text = opt?.text ?? el.value ?? "";
      }
      const cs = getComputedStyle(el as HTMLElement);
      const hadFlex1 = (el as HTMLElement).classList.contains("flex-1");

      span.textContent = text;
      span.style.font = cs.font;
      span.style.color = cs.color;
      span.style.display = "block";
      span.style.whiteSpace = "nowrap";
      span.style.overflow = "hidden";
      span.style.textOverflow = "ellipsis";
      if (hadFlex1) {
        (span.style as any).flex = "1 1 0%";
        span.style.minWidth = "0";
      }
      span.className = strip((el as HTMLElement).className);
      (el as HTMLElement).replaceWith(span);
    });

    // combobox… -> <span>
    cloned
      .querySelectorAll('[role="combobox"], [data-ui="border-select"]')
      .forEach((el) => {
        const span = document.createElement("span");
        span.textContent = (el as HTMLElement).innerText.trim();
        const cs = getComputedStyle(el as HTMLElement);
        span.style.font = cs.font;
        span.style.color = cs.color;
        span.className = strip((el as HTMLElement).className);
        (el as HTMLElement).replaceWith(span);
      });

    // StepDots -> DOTS tĩnh + (tuỳ chọn) label
    cloned.querySelectorAll(".skill-level").forEach((node) => {
      const host = node as HTMLElement;

      const row = host.parentElement as HTMLElement | null;
      if (row) {
        row.style.display = "flex";
        row.style.alignItems = "center";
        row.style.gap = "8px";
        const name = row.firstElementChild as HTMLElement | null;
        if (name) {
          (name.style as any).flex = "1 1 0%";
          name.style.minWidth = "0";
          name.style.overflow = "hidden";
          name.style.textOverflow = "ellipsis";
          name.style.whiteSpace = "nowrap";
        }
      }

      const steps = Math.max(2, Number(host.getAttribute("data-steps") || "4"));
      const idx = Math.max(0, Number(host.getAttribute("data-index") || "0"));
      const label = host.getAttribute("data-level") || "";

      host.innerHTML = "";

      const wrap = document.createElement("span");
      wrap.style.display = "inline-flex";
      wrap.style.alignItems = "center";
      wrap.style.gap = "8px";

      const group = document.createElement("span");
      group.style.display = "inline-flex";
      group.style.gap = "4px";
      for (let i = 0; i < steps; i++) {
        const dot = document.createElement("span");
        dot.style.display = "inline-block";
        dot.style.width = "10px";
        dot.style.height = "10px";
        dot.style.borderRadius = "9999px";
        dot.style.background = "currentColor";
        dot.style.opacity = i <= idx ? "1" : "0.3";
        group.appendChild(dot);
      }
      wrap.appendChild(group);

      if (label) {
        const t = document.createElement("span");
        t.className = "skill-level-label";
        t.textContent = label;
        t.style.fontSize = "12px";
        t.style.opacity = "0.85";
        wrap.appendChild(t);
      }

      host.style.display = "inline-flex";
      host.style.whiteSpace = "nowrap";
      host.style.flex = "0 0 auto";
      host.appendChild(wrap);
    });

    // bỏ hết button còn lại
    cloned.querySelectorAll("button").forEach((b) => b.remove());

    return cloned.innerHTML;
  }

  const handlePreview = () => {
    // đảm bảo font tên đã auto-fit xong trước khi chụp
    fitName();
    const el = document.getElementById("cv-canvas") as HTMLElement | null;
    const html = el ? snapshotStaticHtml(el) : "";
    setPreviewHtml(html);
    setPreview(true);
    setTimeout(() => fitToScreen(), 0);
  };

  // fit lại khi resize
  useEffect(() => {
    if (!preview) return;
    const onResize = () => fitToScreen();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [preview]);

  const fitToScreen = () => {
    const host = previewWrapRef.current;
    const page = host?.querySelector(".cv-paper") as HTMLElement | null;
    if (!host || !page) return;
    const pad = 48;
    const sx = (host.clientWidth - pad) / page.offsetWidth;
    const sy = (host.clientHeight - 120) / page.offsetHeight;
    setZoom(Math.max(0.2, Math.min(sx, sy)));
  };

  /* ================== RENDER ================== */
  return (
    <main className="min-h-dvh w-full bg-neutral-100">
      <Topbar
        title={docTitle}
        onTitleChange={setDocTitle}
        canUndo={history.canUndo}
        canRedo={history.canRedo}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onPreview={handlePreview}
        onSave={() => {
          const data = snapshot();
          const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: "application/json",
          });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `${data.docTitle || "cv-data"}.json`;
          a.click();
          URL.revokeObjectURL(a.href);
        }}
        onDownloadPDF={async () => {
          const data = collectCvData();
          const blob = await renderCVToBlob(data, { template: "two" }); // ⬅️ chỉ định template
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${data.fullName || "CV"}.pdf`;
          a.click();
          URL.revokeObjectURL(url);
        }}
      />

      {/* ======= Khu vực biên tập (ẩn khi xem Preview) ======= */}
      <section className={preview ? "hidden" : "block"}>
        <section className="mx-auto max-w-[1200px] px-4 py-8">
          <div className="grid items-start gap-6 md:grid-cols-[300px_1fr]">
            <div className="md:sticky md:top-8">
              <Textarea
                value={designPrompt}
                onChange={(e) => setDesignPrompt(e.target.value)}
                placeholder="Mô tả giao diện bạn muốn: màu chính, cảm xúc, có avatar to/ nhỏ, ưu tiên kinh nghiệm hay học vấn..."
                className="mt-4"
              />
              <button
                type="button"
                onClick={handleAiDesign}
                className="mt-2 w-full rounded-md bg-emerald-600 px-3 py-2 text-sm font-medium text-white"
              >
                AI gợi ý bố cục & màu sắc
              </button>
              <Textarea
                value={contentPrompt}
                onChange={(e) => setContentPrompt(e.target.value)}
                placeholder="Mô tả kinh nghiệm, kỹ năng, mục tiêu... để AI điền nội dung CV"
                className="mt-4"
              />
              <button
                type="button"
                onClick={handleAiFillContent}
                className="mt-2 w-full rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white"
              >
                AI điền nội dung CV
              </button>
              {leftPanel === "control" ? (
                <ControlPanel
                  onSelect={(label) => {
                    if (label === "Thiết kế & Font") setLeftPanel("design");
                    if (label === "Bố cục") setLeftPanel("layout");
                  }}
                />
              ) : leftPanel === "design" ? (
                <DesignFontPanel
                  onClose={() => setLeftPanel("control")}
                  color={themeColor}
                  onColorChange={setThemeColor}
                  fontFamily={fontFamily}
                  onFontFamilyChange={setFontFamily}
                  fontSizePx={fontSizePx}
                  onFontSizeChange={setFontSizePx}
                  lineHeight={lineHeight}
                  onLineHeightChange={setLineHeight}
                  backgroundId={bgId}
                  onBackgroundChange={setBgId}
                />
              ) : (
                <LayoutPanel
                  onClose={() => setLeftPanel("control")}
                  left={leftOrder.map((k) => ({
                    key: k,
                    label: labelForLeft(k),
                  }))}
                  right={rightOrder.map((k) => ({
                    key: k,
                    label: labelForRight(k),
                  }))}
                  onChange={(l, r) => {
                    setLeftOrder(l as typeof leftOrder);
                    setRightOrder(r as typeof rightOrder);
                  }}
                />
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Google Fonts (ĐỘNG theo fontFamily) */}
              <Head>
                <link
                  rel="preconnect"
                  href="https://fonts.googleapis.com"
                />
                <link
                  rel="preconnect"
                  href="https://fonts.gstatic.com"
                  crossOrigin=""
                />
                <link
                  href={`https://fonts.googleapis.com/css2?family=${encodeURIComponent(
                    fontFamily
                  ).replace(/%20/g, "+")}:wght@400;600;700&display=swap`}
                  rel="stylesheet"
                />
              </Head>

              <div id="cv-canvas">
                <Card
                  className="cv-paper cv-two relative mx-auto w-[980px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5"
                  style={{
                    ["--twocolor" as any]: themeColor,
                    ["--twocolor-strong" as any]: shadeHex(themeColor, -0.25),
                    ["--twocolor-soft" as any]: shadeHex(themeColor, 0.72),
                    ["--twopill-bg" as any]: shadeHex(themeColor, 0.85),
                    ["--twofont" as any]: fontStack(fontFamily),
                    ["--twosize" as any]: `${fontSizePx}px`,
                    ["--twoline" as any]: String(lineHeight),
                    backgroundImage: backgroundFor(bgId, themeColor),
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                  }}
                >
                  {/* Grid 2 cột */}
                  <div className="grid md:grid-cols-[300px_1fr]">
                    {/* ===== LEFT ===== */}
                    <aside className="relative z-[1] border-r bg-white p-5">
                      {/* Ảnh bên trái (cố định trên cùng) */}
                      <div className="rounded-lg border p-4">
                        <div className="flex flex-col items-center">
                          <Avatar className="size-40 ring-1 ring-black/10">
                            {photo ? (
                              <AvatarImage
                                src={photo}
                                alt="Ảnh đại diện"
                                className="object-cover"
                              />
                            ) : (
                              <AvatarFallback>NA</AvatarFallback>
                            )}
                          </Avatar>
                          <div className="mt-3 flex gap-2">
                            <button
                              onClick={pickPhoto}
                              className="rounded border px-3 py-1 text-sm"
                            >
                              Đổi ảnh
                            </button>
                            {photo && (
                              <button
                                onClick={clearPhoto}
                                className="rounded border px-3 py-1 text-sm"
                              >
                                Xoá
                              </button>
                            )}
                          </div>
                          <input
                            ref={fileRef}
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={onPhotoChange}
                          />
                        </div>
                      </div>

                      {/* Các section cột trái được điều khiển bởi leftOrder */}
                      <div className="mt-4 space-y-4">
                        {leftOrder.map((k, i) => (
                          <EditableBlock
                            key={k + "_" + i}
                            variant="section"
                            toolbarPlacement="outside-start"
                            onMoveUp={
                              i > 0
                                ? () => setLeftOrder((x) => moveUp(x, i))
                                : undefined
                            }
                            onMoveDown={
                              i < leftOrder.length - 1
                                ? () => setLeftOrder((x) => moveDown(x, i))
                                : undefined
                            }
                            onAdd={() => handleAdd(k)}
                            onDelete={() =>
                              setLeftOrder((x) =>
                                x.filter((_, idx) => idx !== i)
                              )
                            }
                          >
                            {renderLeft(k)}
                          </EditableBlock>
                        ))}
                      </div>
                    </aside>

                    {/* ===== RIGHT ===== */}
                    <article className="relative z-[1] p-8">
                      {/* Header / Hero beautified */}
                      <div className="relative isolate -mx-8 -mt-8 overflow-hidden rounded-t-md px-8 pb-14 pt-10">
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(120deg, var(--twocolor-soft) 0%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0.9) 100%)",
                          }}
                        />
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
                            backgroundSize: "12px 12px",
                          }}
                        />
                        <div className="bg-[color:var(--twocolor-strong)]/25 absolute -left-24 -top-24 h-[360px] w-[360px] rounded-full blur-3xl" />
                        <div className="absolute -bottom-24 -right-24 h-[320px] w-[420px] rounded-full bg-white/60 blur-2xl" />
                        <div
                          className="absolute left-8 top-8 h-40 w-40 rounded-full opacity-50"
                          style={{
                            background:
                              "conic-gradient(from 210deg, transparent 0 45%, rgba(255,255,255,.35) 45% 70%, transparent 70% 100%)",
                          }}
                        />

                        <div
                          ref={nameContainerRef}
                          className="relative z-10"
                          style={{ ["--twoName" as any]: `${namePx}px` }}
                        >
                          <Textarea
                            data-bullets="none"
                            ref={nameRef}
                            rows={1}
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            onInput={(e) => {
                              e.currentTarget.style.height = "0px";
                              e.currentTarget.style.height =
                                e.currentTarget.scrollHeight + "px";
                            }}
                            style={{
                              ["--twoName" as any]: `${Math.round(
                                nameSize * nameScale
                              )}px`,
                            }}
                            className="cv-name text-[color:var(--twocolor-strong)]/95 resize-none overflow-hidden break-words border-0 bg-transparent px-0 font-extrabold leading-tight tracking-tight shadow-none focus-visible:ring-0"
                          />

                          {/* line ngay dưới tên */}
                          <div
                            className="bg-[color:var(--twocolor-strong)]/80 h-[2px] w-full rounded py-1"
                            style={{
                              marginTop:
                                "clamp(12px, calc(var(--twoName) * 0.28), 36px)",
                            }}
                          />
                          {/* chức danh */}
                          <Textarea
                            data-bullets="none"
                            ref={titleRef}
                            rows={1}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onInput={(e) => {
                              e.currentTarget.style.height = "0px";
                              e.currentTarget.style.height =
                                e.currentTarget.scrollHeight + "px";
                            }}
                            style={{ fontSize: "calc(var(--twosize) * 1.15)" }}
                            className="mt-3 inline-block w-auto min-w-[160px] resize-none overflow-hidden border-0 bg-transparent px-0 font-extrabold leading-none shadow-none focus-visible:ring-0"
                          />
                        </div>

                        <svg
                          className="pointer-events-none absolute bottom-[-1px] left-0 right-0 z-10 block h-10 w-full"
                          viewBox="0 0 1440 60"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M0,24 C240,64 480,0 720,24 C960,48 1200,8 1440,24 L1440,60 L0,60 Z"
                            fill="#fff"
                          />
                        </svg>
                      </div>

                      <div className="space-y-6">
                        {rightOrder.map((k, i) => (
                          <EditableBlock
                            key={k + "_" + i}
                            variant="section"
                            toolbarPlacement="outside-start"
                            onMoveUp={
                              i > 0
                                ? () => setRightOrder((x) => moveUp(x, i))
                                : undefined
                            }
                            onMoveDown={
                              i < rightOrder.length - 1
                                ? () => setRightOrder((x) => moveDown(x, i))
                                : undefined
                            }
                            onAdd={
                              isRightList(k) ? () => handleAdd(k) : undefined
                            }
                            onDelete={() =>
                              setRightOrder((x) =>
                                x.filter((_, idx) => idx !== i)
                              )
                            }
                          >
                            {renderRight(k)}
                          </EditableBlock>
                        ))}
                      </div>
                    </article>
                  </div>

                  {/* Scope font & ép input/textarea nhận cỡ chữ cơ sở */}
                  <style>{`
                    .cv-two { font-family: var(--twofont); font-size: var(--twosize); line-height: var(--twoline); }
                    .cv-two *   { font-family: inherit; line-height: inherit; }
                    .cv-two input, .cv-two textarea, .cv-two select { font-size: inherit }
                    .cv-two .cv-name { font-size: var(--twoName)!important; }
                  `}</style>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>
      </section>

      {/* ======= PREVIEW OVERLAY ======= */}
      {preview && (
        <div className="print-overlay fixed inset-0 z-50 grid grid-rows-[auto_1fr] bg-white">
          {/* toolbar */}
          <div className="flex items-center justify-between border-b px-3 py-2">
            <div className="text-sm font-medium">Xem trước</div>
            <div className="flex items-center gap-2">
              <button
                className="rounded border px-2 py-1"
                onClick={() =>
                  setZoom((z) => Math.max(0.25, +(z - 0.1).toFixed(2)))
                }
              >
                −
              </button>
              <div className="min-w-[64px] text-center text-sm tabular-nums">
                {Math.round(zoom * 100)}%
              </div>
              <button
                className="rounded border px-2 py-1"
                onClick={() =>
                  setZoom((z) => Math.min(1.7, +(z + 0.1).toFixed(2)))
                }
              >
                +
              </button>
              <button
                className="rounded border px-2 py-1"
                onClick={fitToScreen}
              >
                Fit
              </button>
              <button
                className="rounded border px-2 py-1"
                onClick={() => window.print()}
              >
                In / PDF
              </button>
              <button
                className="rounded border px-2 py-1"
                onClick={() => setPreview(false)}
              >
                Đóng
              </button>
            </div>
          </div>

          {/* nội dung */}
          <div
            ref={previewWrapRef}
            className="relative overflow-auto bg-neutral-50 p-6"
          >
            <div
              className="mx-auto origin-top"
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
                width: "fit-content",
              }}
            >
              <div
                className="printarea"
                dangerouslySetInnerHTML={{ __html: previewHtml || "" }}
              />
            </div>
          </div>

          {/* CSS cho in/preview */}
          <style>{`
@page { size: A4; margin: 12mm; }

@media print {
  #__next > *:not(.print-overlay) { display: none !important; }
  #root   > *:not(.print-overlay) { display: none !important; }
  .print-overlay { position: static !important; inset: auto !important; }
  .origin-top { transform: none !important; }
  .overflow-auto { overflow: visible !important; }

  .printarea { width: 210mm !important; margin: 0 auto !important; }
  .printarea .cv-paper {
    width: 210mm !important;
    min-height: 297mm !important;
    box-shadow: none !important;
    border: 0 !important;
  }

  .printarea, .printarea * {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Ép layout 2 cột khi in */
  .printarea .cv-two > .grid,
  .printarea .cv-two .grid { 
    display: grid !important; 
    grid-template-columns: 300px 1fr !important; 
    align-items: start;
  }
}

.cv-paper { width: 980px; }
.printarea .cv-paper { box-shadow: 0 10px 30px rgba(0,0,0,0.08); }

.printarea ul.preview-ul { list-style: disc outside; padding-left: 1.25rem; margin: .25rem 0 .75rem; display:block!important; }
.printarea ul.preview-ul li { display:list-item!important; white-space:normal; margin:.25rem 0; }

/* Ẩn nhãn mức độ kỹ năng khi xem, hiện lại khi in nếu cần */
@media screen { .printarea .skill-level-label { display:none!important; } }
@media print {  .printarea .skill-level-label { display:inline!important; } }
.cv-two .cv-name { font-size: var(--twoName)!important; }
          `}</style>
        </div>
      )}
    </main>
  );

  /* ===== UI helpers ===== */
  function LeftBox({
    title,
    color,
    children,
  }: {
    title: string;
    color: string;
    children: React.ReactNode;
  }) {
    return (
      <div className="mt-1">
        <div
          className="rounded-md px-3 py-2 text-sm font-semibold"
          style={{ backgroundColor: color }}
        >
          {title}
        </div>
        <div className="mt-3 space-y-2">{children}</div>
        <Separator className="mt-4" />
      </div>
    );
  }

  function GhostInput({
    icon: Icon,
    value,
    onChange,
  }: {
    icon: React.ElementType;
    value: string;
    onChange: (v: string) => void;
  }) {
    return (
      <div className="relative pl-6">
        <Icon className="text-foreground/60 absolute left-0 top-1/2 size-4 -translate-y-1/2" />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 border-0 bg-transparent px-0"
        />
      </div>
    );
  }

  function Heading({ children }: { children: string }) {
    return (
      <div className="flex items-center gap-2">
        <h3
          style={{ fontSize: "calc(var(--twosize) * 1.125)" }}
          className="font-bold"
        >
          {children}
        </h3>
        <div className="bg-foreground/20 h-px flex-1" />
      </div>
    );
  }

  function StepDots({
    value,
    onChange,
  }: {
    value: Level;
    onChange: (v: Level) => void;
  }) {
    const idx = Math.max(0, levels.indexOf(value));
    return (
      <div
        className="skill-level inline-flex items-center gap-1"
        data-level={levels[idx]}
        data-index={idx}
        data-steps={levels.length}
      >
        {levels.map((lv, i) => (
          <button
            key={lv}
            type="button"
            aria-label={lv}
            onClick={() => onChange(lv)}
            className={`size-2.5 rounded-full ${
              i <= idx
                ? "bg-[color:var(--twocolor-strong)]"
                : "bg-foreground/30 hover:bg-foreground/60"
            }`}
          />
        ))}
      </div>
    );
  }

  /* ===== Left sections (theo key) ===== */
  function renderLeft(k: LeftSectionKey) {
    switch (k) {
      case "contact":
        return (
          <LeftBox
            title="Thông tin cá nhân"
            color="var(--twocolor-soft)"
          >
            {contactOrder.map((ck, i) => {
              const Icon = iconForKey(ck);
              return (
                <EditableBlock
                  key={ck}
                  variant="item"
                  density="compact"
                  toolbarPlacement="inside-end"
                  onMoveUp={
                    i > 0
                      ? () => setContactOrder((x) => moveUp(x, i))
                      : undefined
                  }
                  onMoveDown={
                    i < contactOrder.length - 1
                      ? () => setContactOrder((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  <div className="relative pl-6">
                    <Icon className="text-foreground/60 absolute left-0 top-1/2 size-4 -translate-y-1/2" />
                    <Input
                      value={contact[ck]}
                      onChange={(e) =>
                        setContact(
                          (prev) =>
                            ({
                              ...(prev as Contact),
                              [ck]: e.target.value,
                            }) as Contact
                        )
                      }
                      className="h-8 border-0 bg-transparent px-0"
                      placeholder={labelForKey(ck)}
                    />
                  </div>
                </EditableBlock>
              );
            })}
          </LeftBox>
        );

      case "education":
        return (
          <LeftBox
            title="Học vấn"
            color="var(--twocolor-soft)"
          >
            {educations.map((ed, i) => (
              <EditableBlock
                key={ed.id}
                variant="item"
                density="normal"
                toolbarPlacement="inside-end"
                onAdd={() =>
                  setEducations((x) => [
                    ...x,
                    {
                      id: mkId("edu"),
                      major: "Đại học / Chuyên ngành",
                      start: "Bắt đầu",
                      end: "Kết thúc",
                      school: "Trường",
                      desc: "",
                    },
                  ])
                }
                onDelete={() =>
                  setEducations((x) => x.filter((k) => k.id !== ed.id))
                }
                onMoveUp={
                  i > 0 ? () => setEducations((x) => moveUp(x, i)) : undefined
                }
                onMoveDown={
                  i < educations.length - 1
                    ? () => setEducations((x) => moveDown(x, i))
                    : undefined
                }
              >
                <div className="space-y-1">
                  <div className="relative pl-6">
                    <GraduationCap className="text-foreground/60 absolute left-0 top-1/2 size-4 -translate-y-1/2" />
                    <Input
                      value={ed.major}
                      onChange={(e) =>
                        setEducations((x) =>
                          x.map((k) =>
                            k.id === ed.id ? { ...k, major: e.target.value } : k
                          )
                        )
                      }
                      className="h-8 border-0 bg-transparent px-0 font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <GhostInput
                      icon={Calendar}
                      value={ed.start}
                      onChange={(v) =>
                        setEducations((x) =>
                          x.map((k) =>
                            k.id === ed.id ? { ...k, start: v } : k
                          )
                        )
                      }
                    />
                    <GhostInput
                      icon={Calendar}
                      value={ed.end}
                      onChange={(v) =>
                        setEducations((x) =>
                          x.map((k) => (k.id === ed.id ? { ...k, end: v } : k))
                        )
                      }
                    />
                  </div>
                  <GhostInput
                    icon={Building2}
                    value={ed.school}
                    onChange={(v) =>
                      setEducations((x) =>
                        x.map((k) => (k.id === ed.id ? { ...k, school: v } : k))
                      )
                    }
                  />
                  <Textarea
                    value={ed.desc}
                    onChange={(e) =>
                      setEducations((x) =>
                        x.map((k) =>
                          k.id === ed.id ? { ...k, desc: e.target.value } : k
                        )
                      )
                    }
                    className="min-h-[68px]"
                    placeholder="Mô tả / thành tích"
                  />
                </div>
              </EditableBlock>
            ))}
          </LeftBox>
        );

      case "skills":
        return (
          <LeftBox
            title="Kỹ năng"
            color="var(--twocolor-soft)"
          >
            {skills.map((s, i) => (
              <EditableBlock
                key={s.id}
                variant="item"
                toolbarPlacement="inside-end"
                density="compact"
                onAdd={() =>
                  setSkills((x) => [
                    ...x,
                    { id: mkId("s"), name: "Kỹ năng", level: "Trung bình" },
                  ])
                }
                onDelete={() =>
                  setSkills((x) => x.filter((k) => k.id !== s.id))
                }
                onMoveUp={
                  i > 0 ? () => setSkills((x) => moveUp(x, i)) : undefined
                }
                onMoveDown={
                  i < skills.length - 1
                    ? () => setSkills((x) => moveDown(x, i))
                    : undefined
                }
              >
                <div className="flex items-center gap-2 pr-10">
                  <Input
                    value={s.name}
                    onChange={(e) =>
                      setSkills((x) =>
                        x.map((k) =>
                          k.id === s.id ? { ...k, name: e.target.value } : k
                        )
                      )
                    }
                    className="h-8 flex-1 border-0 bg-transparent px-0"
                  />
                  <StepDots
                    value={s.level}
                    onChange={(v) =>
                      setSkills((x) =>
                        x.map((k) => (k.id === s.id ? { ...k, level: v } : k))
                      )
                    }
                  />
                </div>
              </EditableBlock>
            ))}
          </LeftBox>
        );

      case "certs":
        return (
          <LeftBox
            title="Chứng chỉ"
            color="var(--twocolor-soft)"
          >
            <div className="space-y-3">
              {certs.map((cc, i) => (
                <EditableBlock
                  key={cc.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="compact"
                  onAdd={() =>
                    setCerts((x) => [
                      ...x,
                      { id: mkId("c"), time: "Năm", name: "Tên chứng chỉ" },
                    ])
                  }
                  onDelete={() =>
                    setCerts((x) => x.filter((k) => k.id !== cc.id))
                  }
                  onMoveUp={
                    i > 0 ? () => setCerts((x) => moveUp(x, i)) : undefined
                  }
                  onMoveDown={
                    i < certs.length - 1
                      ? () => setCerts((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  {/* Dạng dọc: Năm trên – Tên dưới, vẫn nằm trong thẻ */}
                  <div className="flex flex-col gap-2">
                    <Input
                      value={cc.time}
                      onChange={(e) =>
                        setCerts((x) =>
                          x.map((k) =>
                            k.id === cc.id
                              ? {
                                  ...k,
                                  time: e.target.value,
                                }
                              : k
                          )
                        )
                      }
                      className="h-8 w-[120px] font-semibold"
                      placeholder="Năm"
                    />
                    {/* Tên chứng chỉ: textarea tự xuống dòng + tự co giãn */}
                    <Textarea
                      data-bullets="none"
                      rows={1}
                      value={cc.name}
                      onChange={(e) =>
                        setCerts((x) =>
                          x.map((k) =>
                            k.id === cc.id ? { ...k, name: e.target.value } : k
                          )
                        )
                      }
                      onInput={(e) => {
                        e.currentTarget.style.height = "0px";
                        e.currentTarget.style.height =
                          e.currentTarget.scrollHeight + "px";
                      }}
                      className="h-auto min-h-8 w-full resize-none overflow-hidden break-words"
                      placeholder="Tên chứng chỉ"
                    />
                  </div>
                </EditableBlock>
              ))}
            </div>
          </LeftBox>
        );

      case "awards":
        return (
          <LeftBox
            title="Danh hiệu & Giải thưởng"
            color="var(--twocolor-soft)"
          >
            <div className="space-y-3">
              {awards.map((aw, i) => (
                <EditableBlock
                  key={aw.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="compact"
                  onAdd={() =>
                    setAwards((x) => [
                      ...x,
                      { id: mkId("a"), time: "Năm", title: "Tên giải thưởng" },
                    ])
                  }
                  onDelete={() =>
                    setAwards((x) => x.filter((k) => k.id !== aw.id))
                  }
                  onMoveUp={
                    i > 0 ? () => setAwards((x) => moveUp(x, i)) : undefined
                  }
                  onMoveDown={
                    i < awards.length - 1
                      ? () => setAwards((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  {/* Dạng dọc: Năm trên – Tên giải thưởng dưới, vẫn trong thẻ */}
                  <div className="flex flex-col gap-2">
                    <Input
                      value={aw.time}
                      onChange={(e) =>
                        setAwards((x) =>
                          x.map((k) =>
                            k.id === aw.id ? { ...k, time: e.target.value } : k
                          )
                        )
                      }
                      className="h-8 w-[120px] font-semibold"
                      placeholder="Năm"
                    />
                    <Textarea
                      data-bullets="none"
                      rows={1}
                      value={aw.title}
                      onChange={(e) =>
                        setAwards((x) =>
                          x.map((k) =>
                            k.id === aw.id ? { ...k, title: e.target.value } : k
                          )
                        )
                      }
                      onInput={(e) => {
                        e.currentTarget.style.height = "0px";
                        e.currentTarget.style.height =
                          e.currentTarget.scrollHeight + "px";
                      }}
                      className="h-auto min-h-8 w-full resize-none overflow-hidden break-words"
                      placeholder="Tên giải thưởng"
                    />
                  </div>
                </EditableBlock>
              ))}
            </div>
          </LeftBox>
        );

      case "reference":
        return (
          <LeftBox
            title="Người giới thiệu"
            color="var(--twocolor-soft)"
          >
            {references.map((rf) => (
              <EditableBlock
                key={rf.id}
                variant="item"
                density="compact"
                toolbarPlacement="inside-end"
                onAdd={() =>
                  setReferences((x) => [
                    ...x,
                    { id: mkId("ref"), text: "Tên - Chức vụ - Liên hệ" },
                  ])
                }
                onDelete={() =>
                  setReferences((x) => x.filter((k) => k.id !== rf.id))
                }
              >
                <Textarea
                  value={rf.text}
                  onChange={(e) =>
                    setReferences((x) =>
                      x.map((k) =>
                        k.id === rf.id ? { ...k, text: e.target.value } : k
                      )
                    )
                  }
                />
              </EditableBlock>
            ))}
          </LeftBox>
        );

      case "interests":
        return (
          <LeftBox
            title="Sở thích"
            color="var(--twocolor-soft)"
          >
            {interests.map((it, i) => (
              <EditableBlock
                key={it.id}
                variant="item"
                density="compact"
                toolbarPlacement="inside-end"
                onAdd={() =>
                  setInterests((x) => [
                    ...x,
                    { id: mkId("i"), name: "Sở thích" },
                  ])
                }
                onDelete={() =>
                  setInterests((x) => x.filter((k) => k.id !== it.id))
                }
                onMoveUp={
                  i > 0 ? () => setInterests((x) => moveUp(x, i)) : undefined
                }
                onMoveDown={
                  i < interests.length - 1
                    ? () => setInterests((x) => moveDown(x, i))
                    : undefined
                }
              >
                <Input
                  value={it.name}
                  onChange={(e) =>
                    setInterests((x) =>
                      x.map((k) =>
                        k.id === it.id ? { ...k, name: e.target.value } : k
                      )
                    )
                  }
                  className="h-8 border-0 bg-transparent px-0"
                />
              </EditableBlock>
            ))}
          </LeftBox>
        );
    }
  }

  /* ===== Right sections ===== */
  function renderRight(k: RightSectionKey) {
    switch (k) {
      case "objective":
        return (
          <>
            <Heading>Mục tiêu nghề nghiệp</Heading>
            <Textarea
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="mt-2"
            />
          </>
        );
      case "experiences":
        return (
          <>
            <Heading>Kinh nghiệm làm việc</Heading>
            <div className="mt-2 space-y-3">
              {experiences.map((ex, i) => (
                <EditableBlock
                  key={ex.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="normal"
                  onAdd={() =>
                    setExperiences((x) => [
                      ...x,
                      {
                        id: mkId("e"),
                        role: "Chức danh",
                        start: "",
                        end: "",
                        company: "Công ty",
                        desc: "",
                      },
                    ])
                  }
                  onDelete={() =>
                    setExperiences((x) => x.filter((k) => k.id !== ex.id))
                  }
                  onMoveUp={
                    i > 0
                      ? () => setExperiences((x) => moveUp(x, i))
                      : undefined
                  }
                  onMoveDown={
                    i < experiences.length - 1
                      ? () => setExperiences((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  <div className="rounded-md border p-3">
                    <div className="flex items-baseline gap-2">
                      <Input
                        value={ex.role}
                        onChange={(e) =>
                          setExperiences((x) =>
                            x.map((k) =>
                              k.id === ex.id
                                ? { ...k, role: e.target.value }
                                : k
                            )
                          )
                        }
                        className="text-foreground/80 h-7 border-0 bg-transparent px-0 italic shadow-none focus-visible:ring-0"
                      />
                      <div className="text-foreground/70 ml-auto flex items-baseline gap-2 text-sm">
                        <Input
                          value={ex.start}
                          onChange={(e) =>
                            setExperiences((x) =>
                              x.map((k) =>
                                k.id === ex.id
                                  ? { ...k, start: e.target.value }
                                  : k
                              )
                            )
                          }
                          className="h-7 w-[110px]"
                          placeholder="Bắt đầu"
                        />
                        <span>–</span>
                        <Input
                          value={ex.end}
                          onChange={(e) =>
                            setExperiences((x) =>
                              x.map((k) =>
                                k.id === ex.id
                                  ? { ...k, end: e.target.value }
                                  : k
                              )
                            )
                          }
                          className="h-7 w-[110px]"
                          placeholder="Kết thúc"
                        />
                      </div>
                    </div>
                    <Input
                      value={ex.company}
                      onChange={(e) =>
                        setExperiences((x) =>
                          x.map((k) =>
                            k.id === ex.id
                              ? { ...k, company: e.target.value }
                              : k
                          )
                        )
                      }
                      className="mt-2"
                    />
                    <Textarea
                      value={ex.desc}
                      onChange={(e) =>
                        setExperiences((x) =>
                          x.map((k) =>
                            k.id === ex.id ? { ...k, desc: e.target.value } : k
                          )
                        )
                      }
                      className="mt-2"
                    />
                  </div>
                </EditableBlock>
              ))}
            </div>
          </>
        );
      case "projects":
        return (
          <>
            <Heading>Dự án</Heading>
            <div className="mt-2 space-y-3">
              {projects.map((pj, i) => (
                <EditableBlock
                  key={pj.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="normal"
                  onAdd={() =>
                    setProjects((x) => [
                      ...x,
                      {
                        id: mkId("p"),
                        role: "Vai trò",
                        name: "Tên dự án",
                        start: "",
                        end: "",
                        desc: "",
                      },
                    ])
                  }
                  onDelete={() =>
                    setProjects((x) => x.filter((k) => k.id !== pj.id))
                  }
                  onMoveUp={
                    i > 0 ? () => setProjects((x) => moveUp(x, i)) : undefined
                  }
                  onMoveDown={
                    i < projects.length - 1
                      ? () => setProjects((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  <div className="rounded-md border p-3">
                    <div className="flex items-baseline gap-2">
                      <Input
                        value={pj.role}
                        onChange={(e) =>
                          setProjects((x) =>
                            x.map((k) =>
                              k.id === pj.id
                                ? { ...k, role: e.target.value }
                                : k
                            )
                          )
                        }
                        className="text-foreground/80 h-7 border-0 bg-transparent px-0 italic shadow-none focus-visible:ring-0"
                      />
                      <div className="text-foreground/70 ml-auto flex items-baseline gap-2 text-sm">
                        <Input
                          value={pj.start}
                          onChange={(e) =>
                            setProjects((x) =>
                              x.map((k) =>
                                k.id === pj.id
                                  ? { ...k, start: e.target.value }
                                  : k
                              )
                            )
                          }
                          className="h-7 w-[110px]"
                          placeholder="Bắt đầu"
                        />
                        <span>–</span>
                        <Input
                          value={pj.end}
                          onChange={(e) =>
                            setProjects((x) =>
                              x.map((k) =>
                                k.id === pj.id
                                  ? { ...k, end: e.target.value }
                                  : k
                              )
                            )
                          }
                          className="h-7 w-[110px]"
                          placeholder="Kết thúc"
                        />
                      </div>
                    </div>
                    <Input
                      value={pj.name}
                      onChange={(e) =>
                        setProjects((x) =>
                          x.map((k) =>
                            k.id === pj.id ? { ...k, name: e.target.value } : k
                          )
                        )
                      }
                      className="mt-2"
                    />
                    <Textarea
                      value={pj.desc}
                      onChange={(e) =>
                        setProjects((x) =>
                          x.map((k) =>
                            k.id === pj.id ? { ...k, desc: e.target.value } : k
                          )
                        )
                      }
                      className="mt-2"
                    />
                  </div>
                </EditableBlock>
              ))}
            </div>
          </>
        );
      case "certs":
        return (
          <>
            <Heading>Chứng chỉ</Heading>
            {certs.map((cc) => (
              <div
                key={cc.id}
                className="rounded-md border p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">{cc.name}</div>
                  <div className="text-foreground/70 text-sm">{cc.time}</div>
                </div>
              </div>
            ))}
          </>
        );
      case "awards":
        return (
          <>
            <Heading>Danh hiệu & Giải thưởng</Heading>
            {awards.map((aw) => (
              <div
                key={aw.id}
                className="rounded-md border p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">{aw.title}</div>
                  <div className="text-foreground/70 text-sm">{aw.time}</div>
                </div>
              </div>
            ))}
          </>
        );
      case "activities":
        return (
          <>
            <Heading>Hoạt động</Heading>
            <div className="mt-2 space-y-3">
              {activities.map((ac, i) => (
                <EditableBlock
                  key={ac.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="normal"
                  onAdd={() =>
                    setActivities((x) => [
                      ...x,
                      {
                        id: mkId("h"),
                        role: "Vị trí",
                        org: "Tổ chức",
                        start: "",
                        end: "",
                        desc: "",
                      },
                    ])
                  }
                  onDelete={() =>
                    setActivities((x) => x.filter((k) => k.id !== ac.id))
                  }
                  onMoveUp={
                    i > 0 ? () => setActivities((x) => moveUp(x, i)) : undefined
                  }
                  onMoveDown={
                    i < activities.length - 1
                      ? () => setActivities((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  <div className="rounded-md border p-3">
                    <div className="flex items-baseline gap-2">
                      <Input
                        value={ac.role}
                        onChange={(e) =>
                          setActivities((x) =>
                            x.map((k) =>
                              k.id === ac.id
                                ? { ...k, role: e.target.value }
                                : k
                            )
                          )
                        }
                        className="text-foreground/80 h-7 border-0 bg-transparent px-0 italic shadow-none focus-visible:ring-0"
                      />
                      <div className="text-foreground/70 ml-auto flex items-baseline gap-2 text-sm">
                        <Input
                          value={ac.start}
                          onChange={(e) =>
                            setActivities((x) =>
                              x.map((k) =>
                                k.id === ac.id
                                  ? { ...k, start: e.target.value }
                                  : k
                              )
                            )
                          }
                          className="h-7 w-[110px]"
                          placeholder="Bắt đầu"
                        />
                        <span>–</span>
                        <Input
                          value={ac.end}
                          onChange={(e) =>
                            setActivities((x) =>
                              x.map((k) =>
                                k.id === ac.id
                                  ? { ...k, end: e.target.value }
                                  : k
                              )
                            )
                          }
                          className="h-7 w-[110px]"
                          placeholder="Kết thúc"
                        />
                      </div>
                    </div>
                    <Input
                      value={ac.org}
                      onChange={(e) =>
                        setActivities((x) =>
                          x.map((k) =>
                            k.id === ac.id ? { ...k, org: e.target.value } : k
                          )
                        )
                      }
                      className="mt-2"
                    />
                    <Textarea
                      value={ac.desc}
                      onChange={(e) =>
                        setActivities((x) =>
                          x.map((k) =>
                            k.id === ac.id ? { ...k, desc: e.target.value } : k
                          )
                        )
                      }
                      className="mt-2"
                    />
                  </div>
                </EditableBlock>
              ))}
            </div>
          </>
        );
    }
  }
}
