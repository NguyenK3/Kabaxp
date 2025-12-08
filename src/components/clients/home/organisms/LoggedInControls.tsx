"use client";

import React from "react";
import {
  KxIconButton,
  KxVDivider,
} from "@/components/clients/home/atoms/KxAtoms";
import { KxDropdown } from "@/components/clients/home/molecules/KxMolecules";
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  LogOut,
  Mail,
  MessageCircleMore,
  PenSquare,
  Settings,
  Shield,
} from "lucide-react";
import { brand } from "@/components/clients/home/tokens/brand";
import Link from "next/link";
import { toast } from "sonner";
import { clearAccessToken, getAccessToken } from "@/api/token";

type Role = "user" | "company" | "admin";

type Me = {
  id: number;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  displayName?: string | null;
  phoneNumber?: string | null;
  summaryPersonal?: string | null;
  descriptionPersonal?: string | null;
  imagePersonal?: any | null; // JsonB
  roles?: Role[];
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

/** helper lấy avatar url từ JsonB */
function getAvatarUrl(
  imagePersonal: any | null | undefined
): string | undefined {
  if (!imagePersonal) return undefined;
  if (typeof imagePersonal === "string") return imagePersonal;
  if (
    typeof imagePersonal === "object" &&
    typeof imagePersonal.url === "string"
  )
    return imagePersonal.url;
  return undefined;
}

/** helper lấy tên hiển thị */
function getDisplayName(me: Me | null): string {
  if (!me) return "Người dùng";
  if (me.displayName?.trim()) return me.displayName.trim();
  const full = `${me.firstName ?? ""} ${me.lastName ?? ""}`.trim();
  return full || "Người dùng";
}

/** ==========================
 * LoggedInControls (REAL DATA)
 * ========================== */
function LoggedInControls({
  notifications = 0,
  messages = 0,
}: {
  notifications?: number;
  messages?: number;
}) {
  const [me, setMe] = React.useState<Me | null>(null);
  const roles = me?.roles ?? [];
  const isAdmin = roles.includes("admin");
  const isCompany = roles.includes("company");
  const isUser = roles.includes("user") && !isAdmin && !isCompany;
  const [loadingMe, setLoadingMe] = React.useState(true);

  const [openNotif, setOpenNotif] = React.useState(false);
  const [openMsg, setOpenMsg] = React.useState(false);
  const [openAvatar, setOpenAvatar] = React.useState(false);
  const notifRef = React.useRef<HTMLDivElement | null>(null);
  const msgRef = React.useRef<HTMLDivElement | null>(null);
  const avatarRef = React.useRef<HTMLDivElement | null>(null);

  const [avatarSections, setAvatarSections] = React.useState<{
    [k: string]: boolean;
  }>({ jobs: true, cv: true, email: false, privacy: false, upgrade: false });

  const toggleSection = (key: string) =>
    setAvatarSections((s) => ({ ...s, [key]: !s[key] }));

  // Fetch /auth/me
  React.useEffect(() => {
    let cancelled = false;

    async function loadMe() {
      const token = getAccessToken();
      if (!token) {
        setMe(null);
        setLoadingMe(false);
        return;
      }

      try {
        setLoadingMe(true);
        const res = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });

        if (!res.ok) throw new Error("Không lấy được thông tin tài khoản");

        const data: Me = await res.json();
        if (!cancelled) setMe(data);
      } catch (e: any) {
        if (!cancelled) setMe(null);
      } finally {
        if (!cancelled) setLoadingMe(false);
      }
    }

    loadMe();

    // nếu bạn có event auth changed ở nơi khác thì nghe lại
    const onAuthChanged = () => loadMe();
    window.addEventListener("auth:changed", onAuthChanged);
    return () => {
      cancelled = true;
      window.removeEventListener("auth:changed", onAuthChanged);
    };
  }, []);

  // Esc
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenNotif(false);
        setOpenMsg(false);
        setOpenAvatar(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Outside click
  React.useEffect(() => {
    function onClick(e: MouseEvent) {
      const t = e.target as Node;
      if (notifRef.current && !notifRef.current.contains(t))
        setOpenNotif(false);
      if (msgRef.current && !msgRef.current.contains(t)) setOpenMsg(false);
      if (avatarRef.current && !avatarRef.current.contains(t))
        setOpenAvatar(false);
    }

    if (openNotif || openMsg || openAvatar)
      document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openNotif, openMsg, openAvatar]);

  async function onLogout() {
    try {
      const token = getAccessToken();
      if (token) {
        await fetch(`${API_BASE}/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch {
      // ignore
    } finally {
      clearAccessToken();
      setMe(null);
      toast.success("Đã đăng xuất");
      window.dispatchEvent(new Event("auth:changed"));
    }
  }

  const avatarUrl =
    getAvatarUrl(me?.imagePersonal) ?? "https://i.pravatar.cc/100?img=67";

  return (
    <div className="ml-auto flex items-center">
      {/* Notif */}
      {/*<div*/}
      {/*  className="relative mr-3"*/}
      {/*  ref={notifRef}*/}
      {/*>*/}
      {/*  <KxIconButton*/}
      {/*    label="Thông báo"*/}
      {/*    onClick={() => {*/}
      {/*      setOpenNotif((v) => !v);*/}
      {/*      setOpenMsg(false);*/}
      {/*      setOpenAvatar(false);*/}
      {/*    }}*/}
      {/*    counter={notifications}*/}
      {/*  >*/}
      {/*    <Bell className="h-5 w-5 text-slate-700" />*/}
      {/*  </KxIconButton>*/}
      {/*  <KxDropdown*/}
      {/*    open={openNotif}*/}
      {/*    title="Thông báo"*/}
      {/*  >*/}
      {/*    {notifications <= 0 ? (*/}
      {/*      <div className="flex flex-col items-center justify-center px-4 py-8 text-center">*/}
      {/*        <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">*/}
      {/*          <span className="text-4xl">🤖</span>*/}
      {/*        </div>*/}
      {/*        <div className="text-sm text-slate-500">*/}
      {/*          Bạn chưa có thông báo nào*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*    ) : (*/}
      {/*      <ul className="max-h-80 overflow-auto p-2 text-[15px]">*/}
      {/*        {Array.from({ length: Math.min(5, notifications) }).map(*/}
      {/*          (_, i) => (*/}
      {/*            <li*/}
      {/*              key={i}*/}
      {/*              className="rounded-xl p-3 hover:bg-slate-50"*/}
      {/*            >*/}
      {/*              <div className="font-medium text-slate-800">*/}
      {/*                Thông báo #{i + 1}*/}
      {/*              </div>*/}
      {/*              <div className="mt-0.5 text-sm text-slate-500">*/}
      {/*                Vừa cập nhật*/}
      {/*              </div>*/}
      {/*            </li>*/}
      {/*          )*/}
      {/*        )}*/}
      {/*      </ul>*/}
      {/*    )}*/}
      {/*    <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-2 text-right">*/}
      {/*      <a*/}
      {/*        href="#all-notifications"*/}
      {/*        className="text-[13px] font-semibold"*/}
      {/*        style={{ color: brand.green }}*/}
      {/*      >*/}
      {/*        Xem tất cả →*/}
      {/*      </a>*/}
      {/*    </div>*/}
      {/*  </KxDropdown>*/}
      {/*</div>*/}

      {/* Messages */}
      {/*<div*/}
      {/*  className="relative mr-3"*/}
      {/*  ref={msgRef}*/}
      {/*>*/}
      {/*  <KxIconButton*/}
      {/*    label="Tin nhắn"*/}
      {/*    onClick={() => {*/}
      {/*      setOpenMsg((v) => !v);*/}
      {/*      setOpenNotif(false);*/}
      {/*      setOpenAvatar(false);*/}
      {/*    }}*/}
      {/*    counter={messages}*/}
      {/*  >*/}
      {/*    <MessageCircleMore className="h-5 w-5 text-slate-700" />*/}
      {/*  </KxIconButton>*/}
      {/*  <KxDropdown*/}
      {/*    open={openMsg}*/}
      {/*    title="Tin nhắn"*/}
      {/*    widthClass="w-[22rem]"*/}
      {/*  >*/}
      {/*    {messages <= 0 ? (*/}
      {/*      <div className="flex flex-col items-center justify-center px-4 py-8 text-center">*/}
      {/*        <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">*/}
      {/*          <span className="text-4xl">💬</span>*/}
      {/*        </div>*/}
      {/*        <div className="text-sm text-slate-500">*/}
      {/*          Bạn chưa có tin nhắn nào*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*    ) : (*/}
      {/*      <ul className="max-h-80 overflow-auto p-2 text-[15px]">*/}
      {/*        {Array.from({ length: Math.min(5, messages) }).map((_, i) => (*/}
      {/*          <li*/}
      {/*            key={i}*/}
      {/*            className="flex items-start gap-3 rounded-xl p-3 hover:bg-slate-50"*/}
      {/*          >*/}
      {/*            <img*/}
      {/*              src={avatarUrl}*/}
      {/*              alt="avatar"*/}
      {/*              className="h-11 w-11 rounded-full object-cover"*/}
      {/*              referrerPolicy="no-referrer"*/}
      {/*            />*/}
      {/*            <div className="min-w-0 flex-1">*/}
      {/*              <div className="flex items-center justify-between">*/}
      {/*                <div className="truncate font-semibold text-slate-800">*/}
      {/*                  Người dùng {i + 1}*/}
      {/*                </div>*/}
      {/*                <span className="shrink-0 text-xs text-slate-400">*/}
      {/*                  2 phút*/}
      {/*                </span>*/}
      {/*              </div>*/}
      {/*              <div className="mt-0.5 truncate text-sm text-slate-500">*/}
      {/*                Tin nhắn demo #{i + 1} • Xem chi tiết…*/}
      {/*              </div>*/}
      {/*            </div>*/}
      {/*          </li>*/}
      {/*        ))}*/}
      {/*      </ul>*/}
      {/*    )}*/}
      {/*    <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-2 text-right">*/}
      {/*      <a*/}
      {/*        href="#all-messages"*/}
      {/*        className="text-[13px] font-semibold"*/}
      {/*        style={{ color: brand.green }}*/}
      {/*      >*/}
      {/*        Xem tất cả →*/}
      {/*      </a>*/}
      {/*    </div>*/}
      {/*  </KxDropdown>*/}
      {/*</div>*/}

      {/* Avatar */}
      <div
        className="relative mr-4"
        ref={avatarRef}
      >
        <button
          onClick={() => {
            setOpenAvatar((v) => !v);
            setOpenNotif(false);
            setOpenMsg(false);
          }}
          aria-label="Mở menu tài khoản"
          aria-haspopup="menu"
          aria-expanded={openAvatar}
          className="group relative flex items-center"
        >
          <img
            src={avatarUrl}
            alt="Avatar"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
            referrerPolicy="no-referrer"
          />

          <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-200 group-hover:text-slate-700">
            <ChevronDown className="h-3.5 w-3.5" />
          </span>
        </button>

        <KxDropdown
          open={openAvatar}
          title="Tài khoản"
          widthClass="w-[24rem]"
        >
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
            <img
              src={avatarUrl}
              alt="avatar"
              className="h-11 w-11 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <div className="truncate text-[15px] font-semibold text-slate-800">
                {loadingMe ? "Đang tải..." : getDisplayName(me)}
              </div>
              <div className="truncate text-xs text-slate-500">
                {me ? `ID ${me.id} | ${me.email}` : "Chưa đăng nhập"}
              </div>
            </div>
          </div>

          <div className="max-h-[26rem] overflow-auto px-2 py-2 text-[15px]">
            {/* Jobs */}
            <button
              onClick={() => toggleSection("jobs")}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness className="h-5 w-5 text-green-600" /> Quản lý
                tìm việc
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  avatarSections.jobs ? "rotate-180" : ""
                }`}
              />
            </button>
            {avatarSections.jobs && (
              <ul className="mb-2 ml-10 list-disc space-y-1 text-[14px] text-slate-600">
                <li>
                  <Link href={"/saved"}>Việc làm đã lưu</Link>
                </li>
                <li>
                  <Link href={"/candidate/interview-hub"}>
                    Việc làm đã ứng tuyển
                  </Link>
                </li>
                <li>
                  <Link href={"/recommended-jobs"}>
                    Việc làm phù hợp với bạn
                  </Link>
                </li>
              </ul>
            )}
            {/* CV */}
            <button
              onClick={() => toggleSection("cv")}
              className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <PenSquare className="h-5 w-5 text-green-600" /> Quản lý CV &
                Cover letter
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  avatarSections.cv ? "rotate-180" : ""
                }`}
              />
            </button>
            {avatarSections.cv && (
              <ul className="mb-2 ml-10 list-disc space-y-1 text-[14px] text-slate-600">
                <li>
                  <Link href={"/cv"}>Tạo CV</Link>
                </li>
                {/*<li>Nhà tuyển dụng muốn kết nối với bạn</li>*/}
                {/*<li>Nhà tuyển dụng xem hồ sơ</li>*/}
              </ul>
            )}
            {/* Email & Notifications */} {/*<button*/}
            {/*  onClick={() => toggleSection("email")}*/}
            {/*  className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"*/}
            {/*>*/}
            {/*  <span className="inline-flex items-center gap-2">*/}
            {/*    <Mail className="h-5 w-5 text-green-600" /> Cài đặt email &*/}
            {/*    thông báo*/}
            {/*  </span>*/}
            {/*  <ChevronDown*/}
            {/*    className={`h-4 w-4 transition-transform ${*/}
            {/*      avatarSections.email ? "rotate-180" : ""*/}
            {/*    }`}*/}
            {/*  />*/}
            {/*</button>*/}
            {/*{avatarSections.email && (*/}
            {/*  <ul className="mb-2 ml-10 list-disc space-y-1 text-[14px] text-slate-600">*/}
            {/*    <li>Tần suất email</li>*/}
            {/*    <li>Thiết lập thông báo</li>*/}
            {/*  </ul>*/}
            {/*)}
             */}
            {/* Privacy */}
            <button
              onClick={() => toggleSection("privacy")}
              className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" /> Cá nhân & Bảo mật
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  avatarSections.privacy ? "rotate-180" : ""
                }`}
              />
            </button>
            {avatarSections.privacy && (
              <ul className="mb-2 ml-10 list-disc space-y-1 text-[14px] text-slate-600">
                <li>
                  <Link href={"/settings/profile"}>Thông tin cá nhân</Link>
                </li>
                <li>
                  <Link href={"/settings/security/2fa"}>Bảo mật tài khoản</Link>
                </li>
              </ul>
            )}
            {/* Upgrade */}
            <button
              onClick={() => toggleSection("upgrade")}
              className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span className="inline-flex items-center gap-2">
                <Settings className="h-5 w-5 text-green-600" /> Nâng cấp tài
                khoản
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  avatarSections.upgrade ? "rotate-180" : ""
                }`}
              />
            </button>
            {avatarSections.upgrade && (
              <ul className="mb-2 ml-10 list-disc space-y-1 text-[14px] text-slate-600">
                <li>
                  <Link href={"/pricing"}>Kabaxp Pro</Link>
                </li>
              </ul>
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3">
            <button
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-100 py-2 text-[15px] font-semibold text-slate-700 hover:bg-slate-200"
              onClick={onLogout}
            >
              <LogOut className="h-4 w-4" /> Đăng xuất
            </button>
          </div>
        </KxDropdown>
      </div>

      <KxVDivider />
      <span className="mr-4 h-6 w-px bg-slate-200" />

      {/* Employer / Admin CTA theo role */}
      <div className="hidden flex-col leading-tight md:flex">
        {isAdmin && (
          <>
            <span className="text-sm font-medium text-slate-400">
              Bạn là quản trị viên
            </span>
            <Link
              href="/admin/manager"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-slate-800 hover:text-slate-900"
            >
              Vào trang quản trị <ChevronRight className="h-4 w-4" />
            </Link>
          </>
        )}

        {!isAdmin && isCompany && (
          <>
            <span className="text-sm font-medium text-slate-400">
              Tài khoản công ty
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-slate-800 hover:text-slate-900"
            >
              Quản lý tin tuyển dụng <ChevronRight className="h-4 w-4" />
            </Link>
          </>
        )}

        {isUser && (
          <>
            <span className="text-sm font-medium text-slate-400">
              Bạn là nhà tuyển dụng?
            </span>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-slate-800 hover:text-slate-900"
            >
              Đăng tuyển ngay <ChevronRight className="h-4 w-4" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default LoggedInControls;
