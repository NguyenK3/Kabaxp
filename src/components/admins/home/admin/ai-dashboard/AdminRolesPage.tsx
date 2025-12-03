"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Toaster, toast } from "sonner";
import { useRouter } from "next/navigation";
import { apiFetch, clearTokens, getCurrentUserIdFromToken } from "@/api/token";
import { AdminTopNav } from "@/components/admins/home/admin/ai-dashboard/AdminTopNav";

// ==== Types matching backend ====

// listRoles response
type RoleListItem = {
  id: number;
  name: string;
  createdAt?: string;
  _count?: {
    UserRole: number;
    RolePermission: number;
    asParent: number;
    asChild: number;
  };
};

type ListRolesResponse = {
  total: number;
  items: RoleListItem[];
};

// role detail
type RoleHierarchyEdge = {
  parentRoleId: number;
  childRoleId: number;
};

type AccessLevel = "READ" | "WRITE" | "DELETE" | null;

type RolePermission = {
  id: number;
  roleId: number;
  permissionId: number;
  objectType: string;
  objectId: number;
  accessLevel: AccessLevel;
};

type UserRole = {
  userId: number;
  roleId: number;
  context?: any;
};

type RoleDetailResponse = {
  role: {
    id: number;
    name: string;
    createdAt?: string;
    asParent: RoleHierarchyEdge[];
    asChild: RoleHierarchyEdge[];
    RolePermission: RolePermission[];
    UserRole: UserRole[];
  };
  ancestors: number[];
  descendants: number[];
};

// listUserRoles
type UserRolesResponse = {
  direct: (UserRole & { role?: { id: number; name: string } })[];
  effective: { id: number; name: string }[];
};

// evaluate
type EvaluateResponse = {
  level: "NONE" | "READ" | "WRITE" | "DELETE";
  roles: number[];
};

type TabKey = "roles" | "user-roles" | "evaluate";

const PAGE_SIZE = 10;

export default function AdminRolesPage() {
  const router = useRouter();

  const [tab, setTab] = useState<TabKey>("roles");

  // ==== Roles list state ====
  const [roles, setRoles] = useState<RoleListItem[]>([]);
  const [totalRoles, setTotalRoles] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "createdAt" | "foundedYear">(
    "name"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [loadingList, setLoadingList] = useState(false);

  // create role
  const [newRoleName, setNewRoleName] = useState("");

  // role detail
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [roleDetail, setRoleDetail] = useState<RoleDetailResponse | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // forms: edges, permissions, assignments
  const [edgeParentId, setEdgeParentId] = useState<string>("");
  const [edgeChildId, setEdgeChildId] = useState<string>("");

  const [permRoleId, setPermRoleId] = useState<string>("");
  const [permPermissionId, setPermPermissionId] = useState<string>("");
  const [permObjectType, setPermObjectType] = useState<string>("");
  const [permObjectId, setPermObjectId] = useState<string>("");
  const [permAccessLevel, setPermAccessLevel] = useState<AccessLevel>(null);

  const [assignUserId, setAssignUserId] = useState<string>("");
  const [assignRoleId, setAssignRoleId] = useState<string>("");
  const [assignContext, setAssignContext] = useState<string>("");

  // user roles tab
  const [inspectUserId, setInspectUserId] = useState<string>("");
  const [userRoles, setUserRoles] = useState<UserRolesResponse | null>(null);
  const [loadingUserRoles, setLoadingUserRoles] = useState(false);

  // evaluate tab
  const [evalUserId, setEvalUserId] = useState<string>("");
  const [evalObjectType, setEvalObjectType] = useState<string>("");
  const [evalObjectId, setEvalObjectId] = useState<string>("");
  const [evaluateResult, setEvaluateResult] = useState<EvaluateResponse | null>(
    null
  );
  const [loadingEvaluate, setLoadingEvaluate] = useState(false);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalRoles / PAGE_SIZE)),
    [totalRoles]
  );

  // 🔹 Prefill userId từ access token cho các form liên quan user
  useEffect(() => {
    const currentUserId = getCurrentUserIdFromToken();
    if (!currentUserId) return;

    const idStr = String(currentUserId);
    setAssignUserId((prev) => (prev ? prev : idStr));
    setInspectUserId((prev) => (prev ? prev : idStr));
    setEvalUserId((prev) => (prev ? prev : idStr));
  }, []);

  // ===== Helpers =====
  const handleUnauthorized = () => {
    clearTokens(); // xoá access + refresh token
    toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
    router.push("/auth/login");
  };

  const listRoles = async () => {
    try {
      setLoadingList(true);
      const params = new URLSearchParams();
      params.set("page", String(page));
      params.set("pageSize", String(PAGE_SIZE));
      if (q) params.set("q", q);
      params.set("sortBy", sortBy);
      params.set("sortOrder", sortOrder);

      const res = await apiFetch(`/roles?${params.toString()}`);
      const json: ListRolesResponse = await res.json();
      setRoles(json.items);
      setTotalRoles(json.total);
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không tải được danh sách roles.");
      }
    } finally {
      setLoadingList(false);
    }
  };

  const loadRoleDetail = async (id: number) => {
    try {
      setLoadingDetail(true);
      const res = await apiFetch(`/roles/${id}`);
      const json: RoleDetailResponse = await res.json();
      setRoleDetail(json);
      setSelectedRoleId(id);
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không tải được chi tiết role.");
      }
    } finally {
      setLoadingDetail(false);
    }
  };

  useEffect(() => {
    if (tab === "roles") {
      listRoles();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, sortBy, sortOrder, tab]);

  // ==== Actions ====

  const handleCreateRole = async () => {
    if (!newRoleName.trim()) {
      toast.error("Tên role không được để trống.");
      return;
    }
    try {
      const res = await apiFetch("/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newRoleName.trim() }),
      });
      await res.json();
      toast.success("Tạo role thành công.");
      setNewRoleName("");
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể tạo role (có thể trùng tên).");
      }
    }
  };

  const handleUpdateRoleName = async (id: number, name: string) => {
    try {
      const res = await apiFetch(`/roles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      await res.json();
      toast.success("Cập nhật tên role thành công.");
      listRoles();
      if (selectedRoleId === id) loadRoleDetail(id);
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể cập nhật role.");
      }
    }
  };

  const handleDeleteRole = async (id: number) => {
    if (!confirm("Bạn chắc chắn muốn xóa role này?")) return;
    try {
      await apiFetch(`/roles/${id}`, { method: "DELETE" });
      toast.success("Đã xóa role.");
      listRoles();
      if (selectedRoleId === id) {
        setSelectedRoleId(null);
        setRoleDetail(null);
      }
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể xóa role.");
      }
    }
  };

  // edges
  const handleConnectEdge = async () => {
    const parentRoleId = Number(edgeParentId);
    const childRoleId = Number(edgeChildId);
    if (!parentRoleId || !childRoleId) {
      toast.error("Vui lòng nhập parentRoleId và childRoleId.");
      return;
    }
    try {
      const res = await apiFetch("/roles/edges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parentRoleId, childRoleId }),
      });
      await res.json();
      toast.success("Đã tạo quan hệ cha - con.");
      if (selectedRoleId) loadRoleDetail(selectedRoleId);
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể tạo edge (có thể tạo vòng lặp).");
      }
    }
  };

  const handleDisconnectEdge = async () => {
    const parentRoleId = Number(edgeParentId);
    const childRoleId = Number(edgeChildId);
    if (!parentRoleId || !childRoleId) {
      toast.error("Vui lòng nhập parentRoleId và childRoleId.");
      return;
    }
    try {
      const res = await apiFetch("/roles/edges", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parentRoleId, childRoleId }),
      });
      await res.json();
      toast.success("Đã xóa quan hệ cha - con.");
      if (selectedRoleId) loadRoleDetail(selectedRoleId);
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể xóa edge.");
      }
    }
  };

  // permissions
  const handleGrantPermission = async () => {
    const body = {
      roleId: Number(permRoleId),
      permissionId: Number(permPermissionId),
      objectType: permObjectType,
      objectId: Number(permObjectId),
      accessLevel: permAccessLevel,
    };
    if (
      !body.roleId ||
      !body.permissionId ||
      !body.objectType ||
      !body.objectId
    ) {
      toast.error(
        "Vui lòng nhập đủ roleId, permissionId, objectType, objectId."
      );
      return;
    }
    try {
      const res = await apiFetch("/roles/permissions/grant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      await res.json();
      toast.success("Đã gán permission cho role.");
      if (selectedRoleId) loadRoleDetail(selectedRoleId);
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể gán permission.");
      }
    }
  };

  const handleRevokePermission = async (p: RolePermission) => {
    try {
      const res = await apiFetch("/roles/permissions/revoke", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleId: p.roleId,
          permissionId: p.permissionId,
          objectType: p.objectType,
          objectId: p.objectId,
        }),
      });
      await res.json();
      toast.success("Đã thu hồi permission.");
      if (selectedRoleId) loadRoleDetail(selectedRoleId);
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể thu hồi permission.");
      }
    }
  };

  // assignments
  const handleAssignRole = async () => {
    const body: any = {
      userId: Number(assignUserId),
      roleId: Number(assignRoleId),
    };
    if (!body.userId || !body.roleId) {
      toast.error("Vui lòng nhập userId và roleId.");
      return;
    }
    if (assignContext.trim()) {
      try {
        body.context = JSON.parse(assignContext);
      } catch {
        toast.error("Context phải là JSON hợp lệ.");
        return;
      }
    }
    try {
      const res = await apiFetch("/roles/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      await res.json();
      toast.success("Đã gán role cho user.");
      if (selectedRoleId) loadRoleDetail(selectedRoleId);
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể gán role cho user.");
      }
    }
  };

  const handleRevokeRoleForUser = async (userId: number, roleId: number) => {
    try {
      const res = await apiFetch("/roles/assign", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, roleId }),
      });
      await res.json();
      toast.success("Đã thu hồi role từ user.");
      if (selectedRoleId) loadRoleDetail(selectedRoleId);
      listRoles();
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không thể thu hồi role.");
      }
    }
  };

  // user roles tab
  const loadUserRoles = async () => {
    const id = Number(inspectUserId);
    if (!id) {
      toast.error("Vui lòng nhập userId hợp lệ.");
      return;
    }
    try {
      setLoadingUserRoles(true);
      const res = await apiFetch(`/roles/users/${id}`);
      const json: UserRolesResponse = await res.json();
      setUserRoles(json);
      toast.success("Đã tải roles của user.");
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không tải được roles của user.");
      }
    } finally {
      setLoadingUserRoles(false);
    }
  };

  // evaluate tab
  const handleEvaluate = async () => {
    const body = {
      userId: Number(evalUserId),
      objectType: evalObjectType,
      objectId: Number(evalObjectId),
    };
    if (!body.userId || !body.objectType || !body.objectId) {
      toast.error("Vui lòng nhập đầy đủ userId, objectType, objectId.");
      return;
    }
    try {
      setLoadingEvaluate(true);
      const res = await apiFetch("/roles/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json: EvaluateResponse = await res.json();
      setEvaluateResult(json);
      toast.success("Đã evaluate quyền truy cập.");
    } catch (e: any) {
      console.error(e);
      if (e instanceof Error && e.message === "UNAUTHORIZED") {
        handleUnauthorized();
      } else {
        toast.error("Không evaluate được quyền.");
      }
    } finally {
      setLoadingEvaluate(false);
    }
  };

  // UI

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Toaster
        richColors
        position="top-right"
      />

      <AdminTopNav />

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-semibold tracking-tight md:text-2xl"
            >
              RBAC Roles Admin
            </motion.h1>
            <p className="mt-1 text-xs text-slate-400">
              Quản lý roles, hierarchy, permissions và gán role cho người dùng.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/80 px-1 text-xs">
            {[
              { key: "roles", label: "Roles" },
              { key: "user-roles", label: "User roles" },
              { key: "evaluate", label: "Evaluate access" },
            ].map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key as TabKey)}
                  className="relative flex items-center px-3 py-1.5"
                >
                  {active && (
                    <motion.span
                      layoutId="admin-roles-tab"
                      className="absolute inset-0 rounded-full bg-sky-500/15"
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 22,
                      }}
                    />
                  )}
                  <span
                    className={
                      "relative z-10 whitespace-nowrap " +
                      (active
                        ? "font-semibold text-slate-100"
                        : "text-slate-400")
                    }
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {tab === "roles" && (
          <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
            {/* LEFT: roles list + basic forms */}
            <div className="space-y-4">
              {/* Filters + create */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-end">
                  <div className="flex-1">
                    <label className="text-[11px] text-slate-400">
                      Tìm kiếm theo tên
                    </label>
                    <input
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && listRoles()}
                      placeholder="Nhập tên role..."
                      className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <div>
                      <label className="text-[11px] text-slate-400">
                        Sort by
                      </label>
                      <select
                        value={sortBy}
                        onChange={(e) =>
                          setSortBy(e.target.value as typeof sortBy)
                        }
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      >
                        <option value="name">Name</option>
                        <option value="createdAt">Created</option>
                        <option value="foundedYear">Id (fallback)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400">
                        Order
                      </label>
                      <select
                        value={sortOrder}
                        onChange={(e) =>
                          setSortOrder(e.target.value as typeof sortOrder)
                        }
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      >
                        <option value="asc">ASC</option>
                        <option value="desc">DESC</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setPage(1);
                      listRoles();
                    }}
                    className="mt-1 inline-flex items-center justify-center rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
                  >
                    Lọc
                  </button>
                </div>

                <div className="mt-4 border-t border-slate-800 pt-3">
                  <p className="text-[11px] font-semibold text-slate-300">
                    Tạo role mới
                  </p>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <input
                      value={newRoleName}
                      onChange={(e) => setNewRoleName(e.target.value)}
                      placeholder="VD: ADMIN, COMPANY_OWNER..."
                      className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    />
                    <button
                      onClick={handleCreateRole}
                      className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-slate-50 hover:bg-sky-500"
                    >
                      + Tạo role
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Roles table */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Tổng cộng:{" "}
                    <span className="font-semibold text-slate-100">
                      {totalRoles}
                    </span>{" "}
                    roles
                  </span>
                  <span>
                    Trang {page}/{totalPages}
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800">
                  <table className="min-w-full border-separate border-spacing-0 text-xs">
                    <thead>
                      <tr className="bg-slate-900/80 text-slate-300">
                        <th className="px-3 py-2 text-left font-medium">ID</th>
                        <th className="px-3 py-2 text-left font-medium">
                          Name
                        </th>
                        <th className="px-3 py-2 text-right font-medium">
                          Users
                        </th>
                        <th className="px-3 py-2 text-right font-medium">
                          Permissions
                        </th>
                        <th className="px-3 py-2 text-right font-medium">
                          Parents
                        </th>
                        <th className="px-3 py-2 text-right font-medium">
                          Children
                        </th>
                        <th className="px-3 py-2 text-right font-medium">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {roles.map((r) => (
                        <tr
                          key={r.id}
                          className="border-t border-slate-800/80 hover:bg-slate-900/60"
                        >
                          <td className="px-3 py-1.5 text-slate-300">{r.id}</td>
                          <td className="px-3 py-1.5">
                            <div className="text-slate-100">{r.name}</div>
                            {r.createdAt && (
                              <div className="text-[10px] text-slate-500">
                                {new Date(r.createdAt).toLocaleString("vi-VN")}
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-1.5 text-right text-slate-200">
                            {r._count?.UserRole ?? 0}
                          </td>
                          <td className="px-3 py-1.5 text-right text-slate-200">
                            {r._count?.RolePermission ?? 0}
                          </td>
                          <td className="px-3 py-1.5 text-right text-slate-200">
                            {r._count?.asParent ?? 0}
                          </td>
                          <td className="px-3 py-1.5 text-right text-slate-200">
                            {r._count?.asChild ?? 0}
                          </td>
                          <td className="px-3 py-1.5">
                            <div className="flex justify-end gap-2">
                              <button
                                className="rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-100 hover:bg-slate-700"
                                onClick={() => loadRoleDetail(r.id)}
                              >
                                Chi tiết
                              </button>
                              <button
                                className="rounded-md bg-red-500/80 px-2 py-1 text-[11px] text-slate-50 hover:bg-red-500"
                                onClick={() => handleDeleteRole(r.id)}
                              >
                                Xóa
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {!loadingList && roles.length === 0 && (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-3 py-3 text-center text-slate-500"
                          >
                            Không có roles nào.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {loadingList && (
                  <p className="mt-2 text-[11px] text-slate-500">
                    Đang tải danh sách roles...
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 disabled:opacity-40"
                  >
                    ← Trang trước
                  </button>
                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 disabled:opacity-40"
                  >
                    Trang sau →
                  </button>
                </div>
              </motion.div>

              {/* Hierarchy / permission / assign forms */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <h2 className="text-sm font-semibold text-slate-100">
                  Quản lý hierarchy, permissions & assignments
                </h2>
                <p className="mt-1 text-[11px] text-slate-400">
                  Tác động trực tiếp tới dữ liệu RBAC backend.
                </p>

                {/* Edges */}
                <div className="mt-3 grid gap-2 border-t border-slate-800 pt-3 md:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-300">
                      Thêm / xóa edge (parent-child)
                    </p>
                    <div className="mt-2 space-y-1.5 text-[11px]">
                      <input
                        value={edgeParentId}
                        onChange={(e) => setEdgeParentId(e.target.value)}
                        placeholder="parentRoleId"
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                      <input
                        value={edgeChildId}
                        onChange={(e) => setEdgeChildId(e.target.value)}
                        placeholder="childRoleId"
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleConnectEdge}
                          className="flex-1 rounded-lg bg-sky-600 px-2 py-1 text-[11px] font-semibold text-slate-50 hover:bg-sky-500"
                        >
                          + Connect
                        </button>
                        <button
                          onClick={handleDisconnectEdge}
                          className="flex-1 rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-slate-100 hover:bg-slate-700"
                        >
                          Disconnect
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Assign role to user */}
                  <div>
                    <p className="text-[11px] font-semibold text-slate-300">
                      Gán role cho user
                    </p>
                    <div className="mt-2 space-y-1.5 text-[11px]">
                      <input
                        value={assignUserId}
                        onChange={(e) => setAssignUserId(e.target.value)}
                        placeholder="userId"
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                      <input
                        value={assignRoleId}
                        onChange={(e) => setAssignRoleId(e.target.value)}
                        placeholder="roleId"
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                      <textarea
                        value={assignContext}
                        onChange={(e) => setAssignContext(e.target.value)}
                        placeholder='context JSON (optional), ví dụ: {"scope":"company:1"}'
                        className="h-16 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                      <button
                        onClick={handleAssignRole}
                        className="w-full rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-semibold text-slate-50 hover:bg-emerald-500"
                      >
                        + Assign role
                      </button>
                    </div>
                  </div>
                </div>

                {/* Permissions form */}
                <div className="mt-4 border-t border-slate-800 pt-3">
                  <p className="text-[11px] font-semibold text-slate-300">
                    Gán permission cho role
                  </p>
                  <div className="mt-2 grid gap-2 text-[11px] md:grid-cols-3">
                    <input
                      value={permRoleId}
                      onChange={(e) => setPermRoleId(e.target.value)}
                      placeholder="roleId"
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    />
                    <input
                      value={permPermissionId}
                      onChange={(e) => setPermPermissionId(e.target.value)}
                      placeholder="permissionId"
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    />
                    <input
                      value={permObjectType}
                      onChange={(e) => setPermObjectType(e.target.value)}
                      placeholder="objectType (vd: job, company...)"
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    />
                    <input
                      value={permObjectId}
                      onChange={(e) => setPermObjectId(e.target.value)}
                      placeholder="objectId"
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    />
                    <select
                      value={permAccessLevel ?? ""}
                      onChange={(e) =>
                        setPermAccessLevel(
                          (e.target.value || null) as AccessLevel
                        )
                      }
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                    >
                      <option value="">accessLevel (optional)</option>
                      <option value="READ">READ</option>
                      <option value="WRITE">WRITE</option>
                      <option value="DELETE">DELETE</option>
                    </select>
                    <button
                      onClick={handleGrantPermission}
                      className="rounded-lg bg-sky-600 px-2 py-1 text-xs font-semibold text-slate-50 hover:bg-sky-500"
                    >
                      + Grant permission
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: role detail */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex h-full flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
            >
              <h2 className="text-sm font-semibold text-slate-100">
                Chi tiết role
              </h2>
              {!roleDetail && (
                <p className="text-xs text-slate-500">
                  Chọn một role ở bảng bên trái để xem chi tiết (ancestors,
                  descendants, permissions, user assignments).
                </p>
              )}

              {loadingDetail && (
                <p className="text-xs text-slate-400">
                  Đang tải chi tiết role...
                </p>
              )}

              {roleDetail && (
                <div className="flex flex-col gap-3 text-xs">
                  {/* Basic info + rename */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                    <p className="text-[11px] text-slate-400">Role</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-100">
                          #{roleDetail.role.id} – {roleDetail.role.name}
                        </p>
                        {roleDetail.role.createdAt && (
                          <p className="text-[10px] text-slate-500">
                            Created at:{" "}
                            {new Date(roleDetail.role.createdAt).toLocaleString(
                              "vi-VN"
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input
                        defaultValue={roleDetail.role.name}
                        onBlur={(e) =>
                          e.target.value.trim() &&
                          e.target.value.trim() !== roleDetail.role.name &&
                          handleUpdateRoleName(
                            roleDetail.role.id,
                            e.target.value.trim()
                          )
                        }
                        className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                      />
                      <span className="self-center text-[10px] text-slate-500">
                        Blur input để lưu
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-[10px]">
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-slate-200">
                        Users: {roleDetail.role.UserRole.length}
                      </span>
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-slate-200">
                        Permissions: {roleDetail.role.RolePermission.length}
                      </span>
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-slate-200">
                        Parents: {roleDetail.role.asChild.length}
                      </span>
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-slate-200">
                        Children: {roleDetail.role.asParent.length}
                      </span>
                    </div>
                  </div>

                  {/* Ancestors / Descendants */}
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                      <p className="text-[11px] font-semibold text-slate-300">
                        Ancestors
                      </p>
                      {roleDetail.ancestors.length === 0 && (
                        <p className="mt-1 text-[11px] text-slate-500">
                          Không có ancestor.
                        </p>
                      )}
                      {roleDetail.ancestors.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1.5 text-[10px] text-slate-200">
                          {roleDetail.ancestors.map((id) => (
                            <span
                              key={id}
                              className="rounded-full bg-slate-800 px-2 py-0.5"
                            >
                              #{id}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                      <p className="text-[11px] font-semibold text-slate-300">
                        Descendants
                      </p>
                      {roleDetail.descendants.length === 0 && (
                        <p className="mt-1 text-[11px] text-slate-500">
                          Không có descendant.
                        </p>
                      )}
                      {roleDetail.descendants.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1.5 text-[10px] text-slate-200">
                          {roleDetail.descendants.map((id) => (
                            <span
                              key={id}
                              className="rounded-full bg-slate-800 px-2 py-0.5"
                            >
                              #{id}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Permissions list */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                    <p className="text-[11px] font-semibold text-slate-300">
                      Role permissions
                    </p>
                    {roleDetail.role.RolePermission.length === 0 && (
                      <p className="mt-1 text-[11px] text-slate-500">
                        Role hiện chưa có permission nào.
                      </p>
                    )}
                    {roleDetail.role.RolePermission.length > 0 && (
                      <div className="mt-2 max-h-48 overflow-auto rounded-lg border border-slate-800">
                        <table className="min-w-full border-separate border-spacing-0 text-[11px]">
                          <thead>
                            <tr className="bg-slate-900/80 text-slate-300">
                              <th className="px-2 py-1 text-left">Perm</th>
                              <th className="px-2 py-1 text-left">
                                Object type
                              </th>
                              <th className="px-2 py-1 text-right">
                                Object ID
                              </th>
                              <th className="px-2 py-1 text-center">Level</th>
                              <th className="px-2 py-1 text-right"></th>
                            </tr>
                          </thead>
                          <tbody>
                            {roleDetail.role.RolePermission.map((p) => (
                              <tr
                                key={p.id}
                                className="border-t border-slate-800/80"
                              >
                                <td className="px-2 py-1 text-slate-200">
                                  #{p.permissionId}
                                </td>
                                <td className="px-2 py-1 text-slate-200">
                                  {p.objectType}
                                </td>
                                <td className="px-2 py-1 text-right text-slate-200">
                                  {p.objectId}
                                </td>
                                <td className="px-2 py-1 text-center text-slate-100">
                                  {p.accessLevel ?? "NULL"}
                                </td>
                                <td className="px-2 py-1 text-right">
                                  <button
                                    onClick={() => handleRevokePermission(p)}
                                    className="rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-100 hover:bg-slate-700"
                                  >
                                    Revoke
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* User assignments list */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                    <p className="text-[11px] font-semibold text-slate-300">
                      User assignments
                    </p>
                    {roleDetail.role.UserRole.length === 0 && (
                      <p className="mt-1 text-[11px] text-slate-500">
                        Chưa có user nào được gán role này.
                      </p>
                    )}
                    {roleDetail.role.UserRole.length > 0 && (
                      <div className="mt-2 max-h-48 overflow-auto rounded-lg border border-slate-800">
                        <table className="min-w-full border-separate border-spacing-0 text-[11px]">
                          <thead>
                            <tr className="bg-slate-900/80 text-slate-300">
                              <th className="px-2 py-1 text-left">User ID</th>
                              <th className="px-2 py-1 text-left">Context</th>
                              <th className="px-2 py-1 text-right"></th>
                            </tr>
                          </thead>
                          <tbody>
                            {roleDetail.role.UserRole.map((ur, idx) => (
                              <tr
                                key={`${ur.userId}-${idx}`}
                                className="border-t border-slate-800/80"
                              >
                                <td className="px-2 py-1 text-slate-200">
                                  {ur.userId}
                                </td>
                                <td className="px-2 py-1 text-[10px] text-slate-300">
                                  {ur.context
                                    ? JSON.stringify(ur.context)
                                    : "-"}
                                </td>
                                <td className="px-2 py-1 text-right">
                                  <button
                                    onClick={() =>
                                      handleRevokeRoleForUser(
                                        ur.userId,
                                        ur.roleId
                                      )
                                    }
                                    className="rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-100 hover:bg-slate-700"
                                  >
                                    Revoke
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </section>
        )}

        {/* TAB: user roles */}
        {tab === "user-roles" && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
          >
            <h2 className="text-sm font-semibold text-slate-100">
              Xem roles của một user
            </h2>
            <p className="mt-1 text-[11px] text-slate-400">
              Gọi API{" "}
              <code className="font-mono">GET /roles/users/:userId</code> để lấy
              danh sách role trực tiếp và role hiệu lực (qua hierarchy).
            </p>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                value={inspectUserId}
                onChange={(e) => setInspectUserId(e.target.value)}
                placeholder="Nhập userId..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 sm:max-w-xs"
              />
              <button
                onClick={loadUserRoles}
                className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-slate-50 hover:bg-sky-500"
              >
                Tải roles
              </button>
            </div>

            {loadingUserRoles && (
              <p className="mt-2 text-[11px] text-slate-400">
                Đang tải roles của user...
              </p>
            )}

            {userRoles && (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                  <p className="text-[11px] font-semibold text-slate-300">
                    Direct roles (gán trực tiếp)
                  </p>
                  {userRoles.direct.length === 0 && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      User chưa có direct role nào.
                    </p>
                  )}
                  {userRoles.direct.length > 0 && (
                    <ul className="mt-2 space-y-1.5 text-[11px] text-slate-200">
                      {userRoles.direct.map((d, idx) => (
                        <li
                          key={`${d.roleId}-${idx}`}
                          className="flex justify-between rounded-lg bg-slate-900 px-2 py-1"
                        >
                          <div>
                            <span className="font-semibold">
                              #{d.roleId} – {d.role?.name ?? "Unknown"}
                            </span>
                            {d.context && (
                              <span className="ml-1 text-[10px] text-slate-400">
                                {JSON.stringify(d.context)}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                  <p className="text-[11px] font-semibold text-slate-300">
                    Effective roles (qua hierarchy)
                  </p>
                  {userRoles.effective.length === 0 && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      Không có effective role nào.
                    </p>
                  )}
                  {userRoles.effective.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-slate-200">
                      {userRoles.effective.map((r) => (
                        <span
                          key={r.id}
                          className="rounded-full bg-slate-800 px-2 py-0.5"
                        >
                          #{r.id} – {r.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.section>
        )}

        {/* TAB: evaluate */}
        {tab === "evaluate" && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
          >
            <h2 className="text-sm font-semibold text-slate-100">
              Evaluate access của user
            </h2>
            <p className="mt-1 text-[11px] text-slate-400">
              Gọi API <code className="font-mono">POST /roles/evaluate</code> để
              xem user có mức access cao nhất nào với object cụ thể.
            </p>

            <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
              <input
                value={evalUserId}
                onChange={(e) => setEvalUserId(e.target.value)}
                placeholder="userId"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
              <input
                value={evalObjectType}
                onChange={(e) => setEvalObjectType(e.target.value)}
                placeholder="objectType (vd: job, company...)"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
              <input
                value={evalObjectId}
                onChange={(e) => setEvalObjectId(e.target.value)}
                placeholder="objectId"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <button
              onClick={handleEvaluate}
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-slate-50 hover:bg-sky-500"
            >
              Evaluate
            </button>

            {loadingEvaluate && (
              <p className="mt-2 text-[11px] text-slate-400">
                Đang evaluate quyền...
              </p>
            )}

            {evaluateResult && (
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs">
                <p className="text-[11px] text-slate-400">Kết quả evaluate:</p>
                <p className="mt-1 text-sm font-semibold text-sky-300">
                  Level: {evaluateResult.level}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Roles contributing:
                </p>
                {evaluateResult.roles.length === 0 && (
                  <p className="text-[11px] text-slate-500">Không có role.</p>
                )}
                {evaluateResult.roles.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] text-slate-200">
                    {evaluateResult.roles.map((id) => (
                      <span
                        key={id}
                        className="rounded-full bg-slate-800 px-2 py-0.5"
                      >
                        #{id}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.section>
        )}
      </main>
    </div>
  );
}
