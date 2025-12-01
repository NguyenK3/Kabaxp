"use client";

import Head from "next/head";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ControlPanel from "@/components/cv/control-panel";
import EditableBlock from "@/components/cv/editable-block";
import DesignFontPanel from "@/components/cv/design-font-panel";
import LayoutPanel from "@/components/cv/layout-panel";
import Topbar from "@/components/cv/topbar";
import { useHistory } from "@/components/cv/useHistory";
import {
  Building2,
  Calendar,
  Globe,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import CVDocument, { CVData, renderCVToBlob } from "@/components/cv/CVDocument";
import { pdf } from "@react-pdf/renderer";

/* =========================
   Helpers cho màu / nền / fonts
   ========================= */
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
  const r = Math.round(
    Math.min(255, Math.max(0, ((num >> 16) & 255) * (1 + percent)))
  );
  const g = Math.round(
    Math.min(255, Math.max(0, ((num >> 8) & 255) * (1 + percent)))
  );
  const b = Math.round(Math.min(255, Math.max(0, (num & 255) * (1 + percent))));
  return (
    "#" +
    r.toString(16).padStart(2, "0") +
    g.toString(16).padStart(2, "0") +
    b.toString(16).padStart(2, "0")
  );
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

/** Nền nhẹ cho CV (dựa trên theme) */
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

/** Quote tên fonts có khoảng trắng + fallback an toàn */
const fontStack = (name: string) =>
  `${name.includes(" ") ? `"${name}"` : name}, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"`;

type Level = "Cơ bản" | "Trung bình" | "Tốt" | "Thành thạo";

/** Liên hệ (cố định) */
type ContactKey = "phone" | "birthday" | "email" | "facebook" | "address";
type Contact = Record<ContactKey, string>;
/** Liên hệ (tùy chỉnh) */
type ExtraContact = { id: string; label: string; value: string };

/** Học vấn (danh sách) */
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

/** Người giới thiệu (danh sách) */
type ReferenceItem = { id: string; text: string };

type LeftSectionKey =
  | "contact"
  | "education"
  | "skills"
  | "interests"
  | "reference";
type RightSectionKey =
  | "objective"
  | "experiences"
  | "awards"
  | "projects"
  | "certs"
  | "activities";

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

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

export default function TemplateStandardPage() {
  // ===== Left =====
  const [fullName, setFullName] = useState("Nguyên Hoàng");
  const [title, setTitle] = useState("Vị trí ứng tuyển");

  // Liên hệ (cố định + tùy chỉnh)
  const [contact, setContact] = useState<Contact>({
    phone: "0123 456 789",
    birthday: "Ngày sinh",
    email: "nh027471@gmail.com",
    facebook: "facebook.com/TopCV.vn",
    address: "Quận A, thành phố Hà Nội",
  });
  const [contactOrder, setContactOrder] = useState<ContactKey[]>([
    "phone",
    "birthday",
    "email",
    "facebook",
    "address",
  ]);
  const [extraContacts, setExtraContacts] = useState<ExtraContact[]>([]);

  // Học vấn chuyển sang danh sách
  const [educations, setEducations] = useState<EducationItem[]>([
    {
      id: "edu1",
      major: "Ngành học / Môn học",
      start: "Bắt đầu",
      end: "Kết thúc",
      school: "Tên trường học",
      desc: "Mô tả quá trình học tập hoặc thành tích của bạn",
    },
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    { id: "s1", name: "Tên kỹ năng", level: "Trung bình" },
    { id: "s2", name: "Tên kỹ năng", level: "Trung bình" },
    { id: "s3", name: "Tên kỹ năng", level: "Trung bình" },
  ]);

  const [interests, setInterests] = useState<Interest[]>([
    { id: "i1", name: "Tên sở thích" },
    { id: "i2", name: "Tên sở thích" },
  ]);

  // Người giới thiệu
  const [references, setReferences] = useState<ReferenceItem[]>([
    {
      id: "ref1",
      text: "Thông tin người tham chiếu bao gồm tên, chức vụ và thông tin liên hệ",
    },
  ]);

  // ===== Right =====
  const [objective, setObjective] = useState(
    "Mục tiêu nghề nghiệp của bạn, bao gồm mục tiêu ngắn hạn và dài hạn"
  );

  const [experiences, setExperiences] = useState<Exp[]>([
    {
      id: "e1",
      role: "Vị trí công việc",
      start: "Bắt đầu",
      end: "Kết thúc",
      company: "Tên công ty",
      desc: "Mô tả kinh nghiệm làm việc của bạn",
    },
    {
      id: "e2",
      role: "Vị trí công việc",
      start: "Bắt đầu",
      end: "Kết thúc",
      company: "Tên công ty",
      desc: "Mô tả kinh nghiệm làm việc của bạn",
    },
  ]);

  const [projects, setProjects] = useState<Project[]>([
    {
      id: "p1",
      role: "Vị trí của bạn trong dự án",
      name: "Tên dự án",
      start: "Bắt đầu",
      end: "Kết thúc",
      desc: "Mô tả ngắn gọn về dự án...",
    },
    {
      id: "p2",
      role: "Vị trí của bạn trong dự án",
      name: "Tên dự án",
      start: "Bắt đầu",
      end: "Kết thúc",
      desc: "Mô tả ngắn gọn về dự án...",
    },
  ]);

  const [awards, setAwards] = useState<Award[]>([
    { id: "a1", time: "Thời gian", title: "Tên giải thưởng" },
  ]);

  const [certs, setCerts] = useState<Cert[]>([
    { id: "c1", time: "Thời gian", name: "Tên chứng chỉ" },
    { id: "c2", time: "Thời gian", name: "Tên chứng chỉ" },
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "h1",
      role: "Vị trí của bạn",
      org: "Tên tổ chức",
      start: "Bắt đầu",
      end: "Kết thúc",
      desc: "Mô tả hoạt động",
    },
  ]);

  // ===== Section Orders =====
  const [leftOrder, setLeftOrder] = useState<LeftSectionKey[]>([
    "contact",
    "education",
    "skills",
    "interests",
    "reference",
  ]);
  const [rightOrder, setRightOrder] = useState<RightSectionKey[]>([
    "objective",
    "experiences",
    "awards",
    "projects",
    "certs",
    "activities",
  ]);

  // ===== Utils =====
  const mkId = (p = "x") => `${p}_${Math.random().toString(36).slice(2, 9)}`;
  const swap = <T,>(a: T[], i: number, j: number) => {
    const b = a.slice();
    [b[i], b[j]] = [b[j], b[i]];
    return b;
  };
  const moveUp = <T,>(a: T[], i: number) => (i > 0 ? swap(a, i, i - 1) : a);
  const moveDown = <T,>(a: T[], i: number) =>
    i < a.length - 1 ? swap(a, i, i + 1) : a;

  // ===== Type guard =====
  const isRightList = (
    k: RightSectionKey
  ): k is Exclude<RightSectionKey, "objective"> => k !== "objective";

  // ===== Add theo section =====
  function handleSectionAdd(k: LeftSectionKey): void;
  function handleSectionAdd(k: RightSectionKey): void;
  function handleSectionAdd(k: LeftSectionKey | RightSectionKey) {
    switch (k) {
      case "contact":
        setExtraContacts((x) => [
          ...x,
          { id: mkId("ect"), label: "Khác", value: "" },
        ]);
        return;
      case "education":
        setEducations((x) => [
          ...x,
          {
            id: mkId("edu"),
            major: "Ngành học / Môn học",
            start: "Bắt đầu",
            end: "Kết thúc",
            school: "Tên trường học",
            desc: "Mô tả quá trình học tập hoặc thành tích của bạn",
          },
        ]);
        return;
      case "reference":
        setReferences((x) => [
          ...x,
          { id: mkId("ref"), text: "Tên - Chức vụ - Liên hệ" },
        ]);
        return;

      case "skills":
        setSkills((x) => [
          ...x,
          { id: mkId("s"), name: "Tên kỹ năng", level: "Trung bình" },
        ]);
        return;
      case "interests":
        setInterests((x) => [...x, { id: mkId("i"), name: "Tên sở thích" }]);
        return;

      case "experiences":
        setExperiences((x) => [
          ...x,
          {
            id: mkId("e"),
            role: "Vị trí công việc",
            start: "Bắt đầu",
            end: "Kết thúc",
            company: "Tên công ty",
            desc: "Mô tả...",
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
            start: "Bắt đầu",
            end: "Kết thúc",
            desc: "Mô tả...",
          },
        ]);
        return;
      case "awards":
        setAwards((x) => [
          ...x,
          { id: mkId("a"), time: "Thời gian", title: "Tên giải thưởng" },
        ]);
        return;
      case "certs":
        setCerts((x) => [
          ...x,
          { id: mkId("c"), time: "Thời gian", name: "Tên chứng chỉ" },
        ]);
        return;
      case "activities":
        setActivities((x) => [
          ...x,
          {
            id: mkId("h"),
            role: "Vị trí",
            org: "Tên tổ chức",
            start: "Bắt đầu",
            end: "Kết thúc",
            desc: "Mô tả...",
          },
        ]);
        return;

      case "objective":
      default:
        return;
    }
  }

  // ===== Panel trái: control | design =====
  const [leftPanel, setLeftPanel] = useState<"control" | "design" | "layout">(
    "control"
  );

  // === NEW: Tiêu đề tài liệu & Preview mode ===
  const [docTitle, setDocTitle] = useState("CV chưa đặt tên");
  const [preview, setPreview] = useState(false);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const previewWrapRef = useRef<HTMLDivElement>(null);

  // ======= STATE THIẾT KẾ (được điều khiển bởi DesignFontPanel) =======
  const [themeColor, setThemeColor] = useState("#515c51");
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
        styleHint: "corporate", // hoặc cho user chọn
        language: "vi",
      }),
    });

    if (!res.ok) {
      // TODO: toast error
      return;
    }

    const data: AiCvDesignOutput = await res.json();

    // Áp tokens vào state
    setThemeColor(
      data.themeColor.startsWith("#") ? data.themeColor : `#${data.themeColor}`
    );
    setFontFamily(data.fontFamily);
    setFontSizePx(data.fontSizePx);
    setLineHeight(data.lineHeight);
    setBgId(data.bgId);

    setLeftOrder(data.leftOrder as LeftSectionKey[]);
    setRightOrder(data.rightOrder as RightSectionKey[]);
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
      const allowedLevels: Level[] = [
        "Cơ bản",
        "Trung bình",
        "Tốt",
        "Thành thạo",
      ];
      setSkills(
        data.skills.map((s) => ({
          id: mkId("s"),
          name: s.name,
          level: allowedLevels.includes(s.level) ? s.level : "Trung bình",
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

  // === NEW: Quản lý lịch sử bằng snapshot ===
  type Snap = {
    title: string;
    themeColor: string;
    fontFamily: string;
    fontSizePx: number;
    lineHeight: number;
    bgId: number | string | null;
    leftOrder: LeftSectionKey[];
    rightOrder: RightSectionKey[];
  };

  const history = useHistory<Snap>(60);
  const applyingRef = useRef(false);
  const debounceRef = useRef<number | null>(null);

  // tạo snapshot từ state hiện tại
  const makeSnapshot = useMemo(
    () => (): Snap => ({
      title: docTitle,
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

  // apply snapshot về state
  function applySnapshot(s: Snap) {
    applyingRef.current = true;
    setDocTitle(s.title);
    setThemeColor(s.themeColor);
    setFontFamily(s.fontFamily);
    setFontSizePx(s.fontSizePx);
    setLineHeight(s.lineHeight);
    setBgId(s.bgId);
    setLeftOrder(s.leftOrder);
    setRightOrder(s.rightOrder);
    // nhỏ giọt 1 tick để tránh record ngay sau khi apply
    setTimeout(() => (applyingRef.current = false), 0);
  }

  // tự động record khi state đổi (debounce 300ms)
  useEffect(() => {
    if (applyingRef.current) return;
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      history.record(makeSnapshot());
    }, 300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    docTitle,
    themeColor,
    fontFamily,
    fontSizePx,
    lineHeight,
    bgId,
    leftOrder,
    rightOrder,
  ]);

  // === NEW: Handlers cho Topbar ===
  const handleUndo = () => {
    const s = history.undo();
    if (s) applySnapshot(s);
  };
  const handleRedo = () => {
    const s = history.redo();
    if (s) applySnapshot(s);
  };

  // util: clone node và thay control bằng HTML tĩnh "đẹp"
  function snapshotStaticHtml(root: HTMLElement) {
    const cloned = root.cloneNode(true) as HTMLElement;

    // bỏ toolbar / nút edit
    cloned
      .querySelectorAll(
        "[data-editable-toolbar], .editable-toolbar, .eb-toolbar, [data-eb-toolbar], .edit-only, [data-edit-only='true']"
      )
      .forEach((n) => n.remove());

    // thay dòng strip cũ:
    const strip = (cls: string) =>
      cls
        .replace(/\b(border[^\s]*|ring[^\s]*|bg-[^\s]+|shadow[^\s]*)\b/g, "")
        .replace(/\s+/g, " ")
        .trim();

    // TEXTAREA -> <ul><li>...</li></ul> (mỗi dòng = 1 bullet)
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
      // ⬇️ Chốt hiển thị 1 dòng để không bể layout icon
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

    // Shadcn combobox -> <span>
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

    // bỏ hết button còn lại
    cloned.querySelectorAll("button").forEach((b) => b.remove());
    // StepDots (.skill-level) -> static dots for Preview
    // StepDots (.skill-level) -> "meter" + label (đẹp, in ra rõ ràng)
    // StepDots (.skill-level) -> static DOTS + optional label
    cloned.querySelectorAll(".skill-level").forEach((node) => {
      const host = node as HTMLElement;

      // Khoá layout: [Tên kỹ năng][Chấm + nhãn]
      const row = host.parentElement as HTMLElement | null;
      if (row) {
        row.style.display = "flex";
        row.style.alignItems = "center";
        row.style.gap = "8px";
        row.style.flexWrap = "nowrap";
        const name = row.firstElementChild as HTMLElement | null; // span từ <Input>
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

      // Dọn children cũ (các button)
      host.innerHTML = "";

      // Wrapper
      const wrap = document.createElement("span");
      wrap.style.display = "inline-flex";
      wrap.style.alignItems = "center";
      wrap.style.gap = "8px";

      // Nhóm chấm tĩnh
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

      // (Tuỳ chọn) nhãn mức độ – sẽ ẩn khi xem màn hình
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

    return cloned.innerHTML;
  }

  const handlePreview = () => {
    const el = document.getElementById("cv-canvas") as HTMLElement | null;
    const html = el ? snapshotStaticHtml(el) : ""; // dùng snapshot
    setPreviewHtml(html);
    setPreview(true);
    setTimeout(() => fitToScreen(), 0);
  };

  // Khi đang mở preview, resize sẽ tự fit lại
  useEffect(() => {
    if (!preview) return;
    const onResize = () => fitToScreen();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [preview]);

  // Tính "Vừa màn hình"
  const fitToScreen = () => {
    const host = previewWrapRef.current;
    const page = host?.querySelector(".cv-paper") as HTMLElement | null;
    if (!host || !page) return;
    const pad = 48; // lề overlay
    const sx = (host.clientWidth - pad) / page.offsetWidth;
    const sy = (host.clientHeight - 120) / page.offsetHeight;
    setZoom(Math.max(0.2, Math.min(sx, sy)));
  };
  const handleSave = () => {
    const data = makeSnapshot();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${data.title || "cv-data"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  /** Chấm mức độ kỹ năng thay cho dropdown */
  function StepDots({
    value,
    onChange,
  }: {
    value: Level;
    onChange: (v: Level) => void;
  }) {
    const levels: Level[] = ["Cơ bản", "Trung bình", "Tốt", "Thành thạo"];
    const idx = Math.max(0, levels.indexOf(value));
    return (
      <div
        className="skill-level inline-flex items-center gap-1"
        data-level={levels[idx]} /* <- dùng cho Preview */
        data-index={idx}
        data-steps={levels.length}
      >
        {levels.map((lv, i) => (
          <button
            type="button"
            key={lv}
            aria-label={lv}
            className={
              "size-2.5 rounded-full transition " +
              (i <= idx ? "bg-white" : "bg-white/30 hover:bg-white/60")
            }
            onClick={() => onChange(lv)}
          />
        ))}
        {/* text ẩn khi edit; Preview sẽ chuyển thành chữ */}
        <span className="ml-2 hidden text-xs text-white/80">{levels[idx]}</span>
      </div>
    );
  }

  const [photo, setPhoto] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function pickPhoto() {
    fileRef.current?.click();
  }

  function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.readAsDataURL(f);
  }

  function clearPhoto() {
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function iconForKey(key: ContactKey) {
    switch (key) {
      case "phone":
        return Phone;
      case "birthday":
        return Calendar;
      case "email":
        return Mail;
      case "facebook":
        return Globe; // dùng Globe thay icon brand để đồng bộ style
      case "address":
        return MapPin;
    }
  }

  // ngay trong component Page()

  const levels: Level[] = ["Cơ bản", "Trung bình", "Tốt", "Thành thạo"];

  function collectCvData(): CVData {
    return {
      fullName,
      title,
      avatarDataUrl: photo,
      themeColor,
      asideBg: undefined, // đã tính trong PDF nếu bạn không truyền riêng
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

  // ... bên trong TemplateStandardPage
  const handleDownloadPDF = async () => {
    const data = collectCvData();
    const blob = await renderCVToBlob(data, { template: "standard" }); // ⬅️ chỉ định template
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.fullName || "CV"}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-dvh w-full bg-neutral-100">
      {/* === NEW: Topbar === */}
      <Topbar
        title={docTitle}
        onTitleChange={setDocTitle}
        canUndo={history.canUndo}
        canRedo={history.canRedo}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onPreview={handlePreview}
        onSave={handleSave}
        onDownloadPDF={handleDownloadPDF} // ⬅️ thêm
      />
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
                    if (label === "Bố cục") setLeftPanel("layout"); // ⬅️ mới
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
                  onChange={(leftKeys, rightKeys) => {
                    setLeftOrder(leftKeys as typeof leftOrder);
                    setRightOrder(rightKeys as typeof rightOrder);
                  }}
                />
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Load Google Fonts để đổi fonts runtime */}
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
                  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Inter:wght@400;600&family=Roboto:wght@400;700&family=Open+Sans:wght@400;600&family=Merriweather:wght@400;700&display=swap"
                  rel="stylesheet"
                />
              </Head>
              <div id="cv-canvas">
                <div className="cv-paper">
                  <Card
                    className="mx-auto w-[980px] overflow-hidden rounded-lg bg-white py-0 shadow-sm ring-1 ring-black/5"
                    style={{
                      // CSS variables để dùng bên trong
                      ["--cv-accent" as any]: themeColor,
                      ["--cv-sidebar-bg" as any]: shadeHex(themeColor, -0.55),
                      ["--cv-pill-bg" as any]: shadeHex(themeColor, -0.15),

                      // Biến fonts/size/line-height (được scope bên dưới)
                      ["--cv-fonts-family" as any]: fontStack(fontFamily),
                      ["--cv-fonts-size" as any]: `${fontSizePx}px`,
                      ["--cv-line-height" as any]: String(lineHeight),

                      backgroundImage: backgroundFor(bgId, themeColor),
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "cover",
                    }}
                  >
                    {/* Scope CSS buộc tất cả text kế thừa từ biến trên */}
                    <style>{`
                .cv-scope {
                  font-family: var(--cv-font-family);
                  font-size: var(--cv-font-size);
                  line-height: var(--cv-line-height);
                }
                .cv-scope * {
                  font-family: inherit !important;
                  font-size: inherit !important;
                  line-height: inherit !important;
                }
              `}</style>

                    <div className="cv-scope">
                      <div className="grid md:grid-cols-[300px_1fr]">
                        {/* ===== LEFT ===== */}
                        <aside
                          style={{ backgroundColor: "var(--cv-sidebar-bg)" }}
                          className="text-white"
                        >
                          {/* Header avatar + name/title */}
                          <div className="p-6">
                            <div className="flex flex-col items-center">
                              <div className="relative">
                                <Avatar className="size-32 overflow-hidden ring-2 ring-white/10">
                                  {photo ? (
                                    <AvatarImage
                                      src={photo}
                                      alt="Ảnh đại diện"
                                      className="object-cover"
                                    />
                                  ) : (
                                    <AvatarFallback>NH</AvatarFallback>
                                  )}
                                </Avatar>
                              </div>

                              {/* Toolbar ảnh */}
                              <div className="mt-2 flex items-center justify-center gap-2">
                                <button
                                  type="button"
                                  onClick={pickPhoto}
                                  className="rounded-md border bg-black/70 px-2 py-1 text-xs text-white shadow-sm"
                                >
                                  Đổi ảnh
                                </button>
                                {photo && (
                                  <button
                                    type="button"
                                    onClick={clearPhoto}
                                    className="rounded-md border bg-black/70 px-2 py-1 text-xs text-white shadow-sm"
                                  >
                                    Xoá
                                  </button>
                                )}
                                <input
                                  ref={fileRef}
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={onPhotoChange}
                                />
                              </div>

                              <div className="mt-4 text-center">
                                <Input
                                  value={fullName}
                                  onChange={(e) => setFullName(e.target.value)}
                                  className="h-9 w-[220px] border-white/15 bg-white/10 text-center font-semibold text-white placeholder:text-white/60"
                                  placeholder="Họ và tên"
                                />
                                <Input
                                  value={title}
                                  onChange={(e) => setTitle(e.target.value)}
                                  className="mt-2 h-8 w-[220px] border-white/10 bg-white/5 text-center italic text-white/80 placeholder:text-white/60"
                                  placeholder="Vị trí ứng tuyển"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-6 px-6 pb-6">
                            {leftOrder.map((k, i) => (
                              <EditableBlock
                                key={k + "_" + i}
                                variant="section"
                                toolbarPlacement="outside-start"
                                density="normal"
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
                                onAdd={() => handleSectionAdd(k)}
                                onDelete={() =>
                                  setLeftOrder((x) =>
                                    x.filter((_, idx) => idx !== i)
                                  )
                                }
                                onSettings={() =>
                                  alert(`Cài đặt: ${labelForLeft(k)}`)
                                }
                              >
                                {renderLeftSection(k)}
                              </EditableBlock>
                            ))}
                          </div>
                        </aside>

                        {/* ===== RIGHT ===== */}
                        <article className="p-6">
                          <div className="space-y-6">
                            {rightOrder.map((k, i) => (
                              <EditableBlock
                                key={k + "_" + i}
                                variant="section"
                                toolbarPlacement="outside-start"
                                density="normal"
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
                                  isRightList(k)
                                    ? () => handleSectionAdd(k)
                                    : undefined
                                }
                                onDelete={() =>
                                  setRightOrder((x) =>
                                    x.filter((_, idx) => idx !== i)
                                  )
                                }
                                onSettings={() =>
                                  alert(`Cài đặt: ${labelForRight(k)}`)
                                }
                              >
                                {renderRightSection(k)}
                              </EditableBlock>
                            ))}
                          </div>
                        </article>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </section>

      {/* === NEW: Preview Overlay (full trắng, chỉ hiển thị CV) === */}
      {preview && (
        <div className="print-overlay fixed inset-0 z-50 grid grid-rows-[auto_1fr] bg-white">
          {/* Toolbar */}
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

          {/* Nội dung */}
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

          {/* Chỉ in phần giấy + style list/bullets */}
          <style>{`
/* --- In ra A4, chỉ giữ overlay, không còn trang trắng --- */
/* A4 + chỉ in overlay; không còn trang trống */
@page { size: A4; margin: 12mm; } /* đổi 0 nếu bạn muốn full-bleed */

@media print {
  /* Ẩn mọi thứ ngoài overlay preview */
  #__next > *:not(.print-overlay) { display: none !important; }
  #root   > *:not(.print-overlay) { display: none !important; }

  /* Bỏ fixed/transform để bố trí bình thường trên giấy */
  .print-overlay { position: static !important; inset: auto !important; }
  .origin-top { transform: none !important; }
  .overflow-auto { overflow: visible !important; }

  /* Ép khung giấy đúng A4 */
  .printarea { width: 210mm !important; margin: 0 auto !important; }
  .printarea .cv-paper {
    width: 210mm !important;
    min-height: 297mm !important;  /* đủ chiều cao 1 trang */
    box-shadow: none !important;
    border: 0 !important;
  }

  /* Đảm bảo in màu nền */
  .printarea, .printarea * {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  /* Bảo đảm layout 2 cột giống hệt khi xem – không phụ thuộc breakpoint */
.printarea .cv-scope > .grid {
  display: grid !important;
  grid-template-columns: 300px 1fr !important;
  align-items: start;
}
  .printarea .cv-scope > .grid {
    display: grid !important;
    grid-template-columns: 300px 1fr !important;
  }

}


      .cv-paper { width: 980px; }
      .printarea .cv-paper { box-shadow: 0 10px 30px rgba(0,0,0,0.08); }
      .printarea ul.preview-ul { list-style: disc; padding-left: 1.25rem; margin: .25rem 0 .75rem; }
      .printarea ul.preview-ul li { margin: .25rem 0; }
      .printarea ul.preview-ul {
  list-style: disc outside;
  padding-left: 1.25rem;
  margin: .25rem 0 .75rem;
}
.printarea ul.preview-ul li {
  display: list-item;
  white-space: normal;
  margin: .25rem 0;
}
/* Chỉ ẩn khi xem trên màn hình */
@media screen {
  .printarea .skill-level-label { display: none !important; }
}

/* Khi in/PDF thì hiện lại nhãn nếu muốn */
@media print {
  .printarea .skill-level-label { display: inline !important; }
}

.printarea ul.preview-ul { display: block !important; }         /* ép bỏ flex/grid */
.printarea ul.preview-ul li { display: list-item !important; }   /* đảm bảo mỗi item xuống dòng */
.printarea .skill-level { white-space: nowrap; }

    `}</style>
        </div>
      )}
    </main>
  );

  /* ===== Section Renderers ===== */

  function renderLeftSection(key: LeftSectionKey) {
    switch (key) {
      case "contact":
        return (
          <>
            <LeftPill title="Liên hệ" />
            <div className="mt-2 space-y-2">
              {contactOrder.map((ck, i) => {
                const Icon = iconForKey(ck);
                return (
                  <EditableBlock
                    key={ck}
                    variant="item"
                    toolbarPlacement="inside-end"
                    density="compact"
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
                    <div className="relative">
                      <Icon className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                      <Input
                        value={contact[ck]}
                        onChange={(e) =>
                          setContact(
                            (prev) =>
                              ({ ...prev, [ck]: e.target.value }) as Contact
                          )
                        }
                        className="h-8 border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                        placeholder={labelForKey(ck)}
                      />
                    </div>
                  </EditableBlock>
                );
              })}

              {/* Trường tùy chỉnh có Thêm/Xóa/Lên/Xuống */}
              {extraContacts.map((ec, i) => (
                <EditableBlock
                  key={ec.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="compact"
                  onAdd={
                    i === 0
                      ? () =>
                          setExtraContacts((x) => [
                            ...x,
                            { id: mkId("ect"), label: "Khác", value: "" },
                          ])
                      : undefined
                  }
                  onDelete={() =>
                    setExtraContacts((x) => x.filter((k) => k.id !== ec.id))
                  }
                  onMoveUp={
                    i > 0
                      ? () => setExtraContacts((x) => moveUp(x, i))
                      : undefined
                  }
                  onMoveDown={
                    i < extraContacts.length - 1
                      ? () => setExtraContacts((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  <div className="grid grid-cols-[140px_1fr] gap-2">
                    <Input
                      value={ec.label}
                      onChange={(e) =>
                        setExtraContacts((x) =>
                          x.map((k) =>
                            k.id === ec.id ? { ...k, label: e.target.value } : k
                          )
                        )
                      }
                      className="h-8 border-white/15 bg-white/10 text-white placeholder:text-white/60"
                      placeholder="Nhãn (VD: Website)"
                    />
                    <div className="relative">
                      <Link2 className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                      <Input
                        value={ec.value}
                        onChange={(e) =>
                          setExtraContacts((x) =>
                            x.map((k) =>
                              k.id === ec.id
                                ? { ...k, value: e.target.value }
                                : k
                            )
                          )
                        }
                        className="h-8 border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                        placeholder="Giá trị"
                      />
                    </div>
                  </div>
                </EditableBlock>
              ))}
            </div>
            <Separator className="mt-2 bg-white/15" />
          </>
        );

      case "education":
        return (
          <>
            <LeftPill title="Học vấn" />
            <div className="mt-2 space-y-3">
              {educations.map((ed, i) => (
                <EditableBlock
                  key={ed.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="compact"
                  onAdd={
                    i === 0
                      ? () =>
                          setEducations((x) => [
                            ...x,
                            {
                              id: mkId("edu"),
                              major: "Ngành học / Môn học",
                              start: "Bắt đầu",
                              end: "Kết thúc",
                              school: "Tên trường học",
                              desc: "Mô tả quá trình học tập hoặc thành tích của bạn",
                            },
                          ])
                      : undefined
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
                  <div className="space-y-2">
                    {/* Ngành học / Môn học */}
                    <div className="relative">
                      <GraduationCap className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                      <Input
                        value={ed.major}
                        onChange={(e) =>
                          setEducations((x) =>
                            x.map((k) =>
                              k.id === ed.id
                                ? {
                                    ...k,
                                    major: e.target.value,
                                  }
                                : k
                            )
                          )
                        }
                        className="h-8 border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                        placeholder="Ngành học / Môn học"
                      />
                    </div>

                    {/* Bắt đầu / Kết thúc */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                        <Input
                          value={ed.start}
                          onChange={(e) =>
                            setEducations((x) =>
                              x.map((k) =>
                                k.id === ed.id
                                  ? {
                                      ...k,
                                      start: e.target.value,
                                    }
                                  : k
                              )
                            )
                          }
                          className="h-8 border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                          placeholder="Bắt đầu"
                        />
                      </div>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                        <Input
                          value={ed.end}
                          onChange={(e) =>
                            setEducations((x) =>
                              x.map((k) =>
                                k.id === ed.id
                                  ? {
                                      ...k,
                                      end: e.target.value,
                                    }
                                  : k
                              )
                            )
                          }
                          className="h-8 border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                          placeholder="Kết thúc"
                        />
                      </div>
                    </div>

                    {/* Tên trường học */}
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                      <Input
                        value={ed.school}
                        onChange={(e) =>
                          setEducations((x) =>
                            x.map((k) =>
                              k.id === ed.id
                                ? {
                                    ...k,
                                    school: e.target.value,
                                  }
                                : k
                            )
                          )
                        }
                        className="h-8 border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                        placeholder="Tên trường học"
                      />
                    </div>

                    {/* Mô tả */}
                    <div className="relative">
                      <Textarea
                        data-bullets="lines"
                        value={ed.desc}
                        onChange={(e) =>
                          setEducations((x) =>
                            x.map((k) =>
                              k.id === ed.id
                                ? {
                                    ...k,
                                    desc: e.target.value,
                                  }
                                : k
                            )
                          )
                        }
                        className="min-h-[84px] border-white/15 bg-white/10 pl-8 text-white placeholder:text-white/60"
                        placeholder="Mô tả quá trình học tập hoặc thành tích của bạn"
                      />
                    </div>
                  </div>
                </EditableBlock>
              ))}
            </div>
            <Separator className="bg-white/12 mt-2" />
          </>
        );

      case "skills":
        return (
          <>
            <LeftPill title="Kỹ năng" />
            <div className="mt-2 space-y-2">
              {skills.map((s, i) => (
                <EditableBlock
                  key={s.id}
                  variant="item"
                  toolbarPlacement="outside-end" // tránh chồng lên StepDots
                  density="compact"
                  /* ...handlers */
                >
                  <div className="flex items-center gap-2 pr-12">
                    <Input
                      value={s.name}
                      onChange={(e) =>
                        setSkills((x) =>
                          x.map((k) =>
                            k.id === s.id ? { ...k, name: e.target.value } : k
                          )
                        )
                      }
                      className="h-8 flex-1 border-white/15 bg-white/10 text-white placeholder:text-white/60"
                      placeholder="Tên kỹ năng"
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
            </div>
            <Separator className="bg-white/12 mt-2" />
          </>
        );

      case "interests":
        return (
          <>
            <LeftPill title="Sở thích" />
            <div className="mt-2 space-y-2">
              {interests.map((it, i) => (
                <EditableBlock
                  key={it.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="compact"
                  onAdd={
                    i === 0
                      ? () =>
                          setInterests((x) => [
                            ...x,
                            { id: mkId("i"), name: "Tên sở thích" },
                          ])
                      : undefined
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
                    className="h-8 border-white/15 bg-white/10 text-white placeholder:text-white/60"
                    placeholder="Tên sở thích"
                  />
                </EditableBlock>
              ))}
            </div>
            <Separator className="bg-white/12 mt-2" />
          </>
        );

      case "reference":
        return (
          <>
            <LeftPill title="Người giới thiệu" />
            <div className="mt-2 space-y-2">
              {references.map((rf, i) => (
                <EditableBlock
                  key={rf.id}
                  variant="item"
                  toolbarPlacement="inside-end"
                  density="compact"
                  onAdd={
                    i === 0
                      ? () =>
                          setReferences((x) => [
                            ...x,
                            {
                              id: mkId("ref"),
                              text: "Tên - Chức vụ - Liên hệ",
                            },
                          ])
                      : undefined
                  }
                  onDelete={() =>
                    setReferences((x) => x.filter((k) => k.id !== rf.id))
                  }
                  onMoveUp={
                    i > 0 ? () => setReferences((x) => moveUp(x, i)) : undefined
                  }
                  onMoveDown={
                    i < references.length - 1
                      ? () => setReferences((x) => moveDown(x, i))
                      : undefined
                  }
                >
                  <Textarea
                    data-bullets="lines"
                    value={rf.text}
                    onChange={(e) =>
                      setReferences((x) =>
                        x.map((k) =>
                          k.id === rf.id ? { ...k, text: e.target.value } : k
                        )
                      )
                    }
                    className="min-h-[84px] border-white/15 bg-white/10 text-white placeholder:text-white/60"
                    placeholder="Tên - Chức vụ - SĐT/Email"
                  />
                </EditableBlock>
              ))}
            </div>
            <Separator className="bg-white/12 mt-2" />
          </>
        );
    }
  }

  function renderRightSection(key: RightSectionKey) {
    switch (key) {
      case "objective":
        return (
          <>
            <HeadingCapsule title="Mục tiêu nghề nghiệp" />
            <Textarea
              data-bullets="lines"
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
            />
          </>
        );

      case "experiences":
        return (
          <>
            <HeadingCapsule title="Kinh nghiệm làm việc" />
            {experiences.map((ex, i) => (
              <EditableBlock
                key={ex.id}
                variant="item"
                toolbarPlacement="inside-end"
                density="normal"
                onAdd={
                  i === 0
                    ? () =>
                        setExperiences((x) => [
                          ...x,
                          {
                            id: mkId("e"),
                            role: "Vị trí công việc",
                            start: "Bắt đầu",
                            end: "Kết thúc",
                            company: "Tên công ty",
                            desc: "Mô tả...",
                          },
                        ])
                    : undefined
                }
                onDelete={() =>
                  setExperiences((x) => x.filter((k) => k.id !== ex.id))
                }
                onMoveUp={
                  i > 0 ? () => setExperiences((x) => moveUp(x, i)) : undefined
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
                            k.id === ex.id ? { ...k, role: e.target.value } : k
                          )
                        )
                      }
                      placeholder="Vị trí công việc"
                      className="text-muted-foreground h-6 max-w-sm border-0 bg-transparent px-0 py-0 italic leading-6 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    <GhostRange
                      start={ex.start}
                      end={ex.end}
                      onStartChange={(v) =>
                        setExperiences((x) =>
                          x.map((k) =>
                            k.id === ex.id ? { ...k, start: v } : k
                          )
                        )
                      }
                      onEndChange={(v) =>
                        setExperiences((x) =>
                          x.map((k) => (k.id === ex.id ? { ...k, end: v } : k))
                        )
                      }
                      className="ml-auto shrink-0"
                    />
                  </div>
                  <Input
                    value={ex.company}
                    onChange={(e) =>
                      setExperiences((x) =>
                        x.map((k) =>
                          k.id === ex.id ? { ...k, company: e.target.value } : k
                        )
                      )
                    }
                    placeholder="Tên công ty"
                    className="mt-2"
                  />
                  <Textarea
                    data-bullets="lines"
                    value={ex.desc}
                    onChange={(e) =>
                      setExperiences((x) =>
                        x.map((k) =>
                          k.id === ex.id ? { ...k, desc: e.target.value } : k
                        )
                      )
                    }
                    placeholder="Mô tả kinh nghiệm làm việc của bạn"
                    className="mt-2"
                  />
                </div>
              </EditableBlock>
            ))}
          </>
        );

      case "awards":
        return (
          <>
            <HeadingCapsule title="Danh hiệu và giải thưởng" />
            {awards.map((aw, i) => (
              <EditableBlock
                key={aw.id}
                variant="item"
                toolbarPlacement="inside-end"
                density="normal"
                onAdd={
                  i === 0
                    ? () =>
                        setAwards((x) => [
                          ...x,
                          {
                            id: mkId("a"),
                            time: "Thời gian",
                            title: "Tên giải thưởng",
                          },
                        ])
                    : undefined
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
                <div className="rounded-md border p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Input
                      value={aw.time}
                      onChange={(e) =>
                        setAwards((x) =>
                          x.map((k) =>
                            k.id === aw.id ? { ...k, time: e.target.value } : k
                          )
                        )
                      }
                      className="h-8 w-32"
                      placeholder="Thời gian"
                    />
                    <Input
                      value={aw.title}
                      onChange={(e) =>
                        setAwards((x) =>
                          x.map((k) =>
                            k.id === aw.id ? { ...k, title: e.target.value } : k
                          )
                        )
                      }
                      className="flex-1"
                      placeholder="Tên giải thưởng"
                    />
                  </div>
                </div>
              </EditableBlock>
            ))}
          </>
        );

      case "projects":
        return (
          <>
            <HeadingCapsule title="Dự án" />
            {projects.map((pj, i) => (
              <EditableBlock
                key={pj.id}
                variant="item"
                toolbarPlacement="inside-end"
                density="normal"
                onAdd={
                  i === 0
                    ? () =>
                        setProjects((x) => [
                          ...x,
                          {
                            id: mkId("p"),
                            role: "Vai trò",
                            name: "Tên dự án",
                            start: "Bắt đầu",
                            end: "Kết thúc",
                            desc: "Mô tả...",
                          },
                        ])
                    : undefined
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
                            k.id === pj.id ? { ...k, role: e.target.value } : k
                          )
                        )
                      }
                      className="text-muted-foreground h-6 max-w-sm border-0 bg-transparent px-0 py-0 italic leading-6 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      placeholder="Vị trí của bạn trong dự án"
                    />
                    <GhostRange
                      start={pj.start}
                      end={pj.end}
                      onStartChange={(v) =>
                        setProjects((x) =>
                          x.map((k) =>
                            k.id === pj.id ? { ...k, start: v } : k
                          )
                        )
                      }
                      onEndChange={(v) =>
                        setProjects((x) =>
                          x.map((k) => (k.id === pj.id ? { ...k, end: v } : k))
                        )
                      }
                      className="ml-auto shrink-0"
                    />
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
                    placeholder="Tên dự án"
                  />
                  <Textarea
                    data-bullets="lines"
                    value={pj.desc}
                    onChange={(e) =>
                      setProjects((x) =>
                        x.map((k) =>
                          k.id === pj.id ? { ...k, desc: e.target.value } : k
                        )
                      )
                    }
                    className="mt-2"
                    placeholder="Mô tả dự án, mục tiêu, vai trò, công nghệ và thành tựu"
                  />
                </div>
              </EditableBlock>
            ))}
          </>
        );

      case "certs":
        return (
          <>
            <HeadingCapsule title="Chứng chỉ" />
            {certs.map((cc, i) => (
              <EditableBlock
                key={cc.id}
                variant="item"
                toolbarPlacement="inside-end"
                density="normal"
                onAdd={
                  i === 0
                    ? () =>
                        setCerts((x) => [
                          ...x,
                          {
                            id: mkId("c"),
                            time: "Thời gian",
                            name: "Tên chứng chỉ",
                          },
                        ])
                    : undefined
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
                <div className="rounded-md border p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Input
                      value={cc.time}
                      onChange={(e) =>
                        setCerts((x) =>
                          x.map((k) =>
                            k.id === cc.id ? { ...k, time: e.target.value } : k
                          )
                        )
                      }
                      className="h-8 w-32"
                      placeholder="Thời gian"
                    />
                    <Input
                      value={cc.name}
                      onChange={(e) =>
                        setCerts((x) =>
                          x.map((k) =>
                            k.id === cc.id ? { ...k, name: e.target.value } : k
                          )
                        )
                      }
                      className="flex-1"
                      placeholder="Tên chứng chỉ"
                    />
                  </div>
                </div>
              </EditableBlock>
            ))}
          </>
        );

      case "activities":
        return (
          <>
            <HeadingCapsule title="Hoạt động" />
            {activities.map((ac, i) => (
              <EditableBlock
                key={ac.id}
                variant="item"
                toolbarPlacement="inside-end"
                density="normal"
                onAdd={
                  i === 0
                    ? () =>
                        setActivities((x) => [
                          ...x,
                          {
                            id: mkId("h"),
                            role: "Vị trí",
                            org: "Tên tổ chức",
                            start: "Bắt đầu",
                            end: "Kết thúc",
                            desc: "Mô tả...",
                          },
                        ])
                    : undefined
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
                            k.id === ac.id ? { ...k, role: e.target.value } : k
                          )
                        )
                      }
                      className="text-muted-foreground h-6 max-w-sm border-0 bg-transparent px-0 py-0 italic leading-6 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      placeholder="Vị trí của bạn"
                    />
                    <GhostRange
                      start={ac.start}
                      end={ac.end}
                      onStartChange={(v) =>
                        setActivities((x) =>
                          x.map((k) =>
                            k.id === ac.id ? { ...k, start: v } : k
                          )
                        )
                      }
                      onEndChange={(v) =>
                        setActivities((x) =>
                          x.map((k) => (k.id === ac.id ? { ...k, end: v } : k))
                        )
                      }
                      className="ml-auto shrink-0"
                    />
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
                    placeholder="Tên tổ chức"
                  />
                  <Textarea
                    data-bullets="lines"
                    value={ac.desc}
                    onChange={(e) =>
                      setActivities((x) =>
                        x.map((k) =>
                          k.id === ac.id ? { ...k, desc: e.target.value } : k
                        )
                      )
                    }
                    className="mt-2"
                    placeholder="Mô tả hoạt động"
                  />
                </div>
              </EditableBlock>
            ))}
          </>
        );
    }
  }
}

/* ===== Helpers (UI) ===== */

function HeadingCapsule({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="rounded-full px-4 py-1 font-semibold text-white"
        style={{ backgroundColor: "var(--cv-pill-bg)" }}
      >
        {title}
      </span>
      <div className="bg-muted-foreground/30 h-px flex-1" />
    </div>
  );
}

function LeftPill({ title }: { title: string }) {
  return (
    <div className="inline-flex items-center">
      <span
        className="rounded-full px-3 py-1 font-medium text-white shadow-sm"
        style={{ backgroundColor: "var(--cv-pill-bg)" }}
      >
        {title}
      </span>
    </div>
  );
}

function labelForKey(key: ContactKey): string {
  switch (key) {
    case "phone":
      return "SĐT";
    case "birthday":
      return "Ngày sinh";
    case "email":
      return "Email";
    case "facebook":
      return "Facebook";
    case "address":
      return "Địa chỉ";
  }
}

function labelForLeft(k: LeftSectionKey): string {
  switch (k) {
    case "contact":
      return "Liên hệ";
    case "education":
      return "Học vấn";
    case "skills":
      return "Kỹ năng";
    case "interests":
      return "Sở thích";
    case "reference":
      return "Người giới thiệu";
  }
}

function labelForRight(k: RightSectionKey): string {
  switch (k) {
    case "objective":
      return "Mục tiêu nghề nghiệp";
    case "experiences":
      return "Kinh nghiệm làm việc";
    case "awards":
      return "Danh hiệu và giải thưởng";
    case "projects":
      return "Dự án";
    case "certs":
      return "Chứng chỉ";
    case "activities":
      return "Hoạt động";
  }
}

/* ---- Ghost inputs cho 'Bắt đầu – Kết thúc' ---- */
function GhostRange({
  start,
  end,
  onStartChange,
  onEndChange,
  className = "",
}: {
  start: string;
  end: string;
  onStartChange: (v: string) => void;
  onEndChange: (v: string) => void;
  className?: string;
}) {
  const ghost =
    "h-6 w-[120px] bg-transparent border-0 shadow-none px-0 m-0 " +
    "italic text-muted-foreground " +
    "focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:italic";
  return (
    <div className={`ml-auto flex items-baseline gap-2 ${className}`}>
      <Input
        value={start}
        onChange={(e) => onStartChange(e.target.value)}
        className={`${ghost} text-right`}
        placeholder="Bắt đầu"
      />
      <span className="text-muted-foreground italic">–</span>
      <Input
        value={end}
        onChange={(e) => onEndChange(e.target.value)}
        className={ghost}
        placeholder="Kết thúc"
      />
    </div>
  );
}
