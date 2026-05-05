import { Department, LogType, UserRole, createActor } from "@/backend";
import type { ActivityEntry, LogEntry, ModuleState, UserInfo } from "@/backend";
import { hashPassword } from "@/lib/utils";
import {
  cn,
  departmentLabel,
  formatRelativeTime,
  roleLabel,
} from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  FileText,
  Loader2,
  Shield,
  ToggleLeft,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────

type AdminTab = "users" | "modules" | "logs" | "activity";
type LogFilter = "all" | LogType;

const DEPARTMENTS = Object.values(Department);
const ROLES = Object.values(UserRole);

// ── Input style helper ─────────────────────────────────────────────────────

const inputCls =
  "w-full bg-background border border-input rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-primary";
const selectCls =
  "w-full bg-background border border-input rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-primary";

// ── Data hooks ─────────────────────────────────────────────────────────────

function useUsers() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery<UserInfo[]>({
    queryKey: ["admin-users", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getUsers(sessionId);
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 60_000,
  });
}

function useLogs() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery<LogEntry[]>({
    queryKey: ["admin-logs", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getLogs(sessionId, {});
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 30_000,
  });
}

function useActivity() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery<ActivityEntry[]>({
    queryKey: ["activity-stream", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getActivityStream(sessionId, BigInt(50));
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 5_000,
  });
}

function useModules() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  return useQuery<ModuleState[]>({
    queryKey: ["module-states", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getModuleStates(sessionId);
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 30_000,
  });
}

// ── Shared UI ──────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase mb-1">
      {children}
    </p>
  );
}

function LoadingRow({ cols }: { cols: number }) {
  return (
    <tr>
      <td
        colSpan={cols}
        className="px-4 py-8 text-center text-xs font-mono text-muted-foreground"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
        LOADING...
      </td>
    </tr>
  );
}

function EmptyRow({ cols, label }: { cols: number; label: string }) {
  return (
    <tr>
      <td
        colSpan={cols}
        className="px-4 py-8 text-center text-xs font-mono text-muted-foreground"
        data-ocid="admin.empty_state"
      >
        {label}
      </td>
    </tr>
  );
}

function TableHead({ cols }: { cols: string[] }) {
  return (
    <thead>
      <tr className="border-b border-border bg-muted">
        {cols.map((c) => (
          <th
            key={c}
            className="text-left px-4 py-2 text-xs font-mono text-muted-foreground tracking-widest"
          >
            {c}
          </th>
        ))}
      </tr>
    </thead>
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80"
      data-ocid="admin.dialog"
    >
      <div className="w-full max-w-md mx-4 rounded border border-border bg-card shadow-xl">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <h2 className="text-xs font-mono tracking-widest text-foreground uppercase">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted-foreground hover:text-foreground"
            data-ocid="admin.close_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── Tab 1: Users ───────────────────────────────────────────────────────────

interface UserForm {
  id: string;
  displayName: string;
  password: string;
  role: UserRole;
  department: Department | "";
}

function UsersTab() {
  const { actor } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  const qc = useQueryClient();
  const { data: users = [], isLoading } = useUsers();

  const blank: UserForm = {
    id: "",
    displayName: "",
    password: "",
    role: UserRole.Viewer,
    department: "",
  };
  const [form, setForm] = useState<UserForm>(blank);
  const [editUser, setEditUser] = useState<UserInfo | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UserInfo | null>(null);

  const set = <K extends keyof UserForm>(k: K, v: UserForm[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const createUser = useMutation({
    mutationFn: async () => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      const ph = await hashPassword(form.password);
      return actor.createUser(sessionId, {
        id: form.id,
        displayName: form.displayName,
        role: form.role,
        passwordHash: ph,
        department: form.department
          ? (form.department as Department)
          : undefined,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setForm(blank);
    },
  });

  const updateUser = useMutation({
    mutationFn: async () => {
      if (!actor || !sessionId || !editUser)
        throw new Error("Not authenticated");
      return actor.updateUser(sessionId, editUser.id, {
        displayName: editUser.displayName,
        role: editUser.role,
        isActive: editUser.isActive,
        department: editUser.department ?? undefined,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setEditUser(null);
    },
  });

  const deleteUser = useMutation({
    mutationFn: async (userId: string) => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      return actor.deleteUser(sessionId, userId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      setDeleteTarget(null);
    },
  });

  return (
    <div className="space-y-6" data-ocid="admin.users_panel">
      {/* Users table */}
      <div className="rounded border border-border bg-card overflow-x-auto">
        <table className="w-full text-sm font-mono min-w-[560px]">
          <TableHead
            cols={[
              "USERNAME",
              "DISPLAY NAME",
              "ROLE",
              "DEPARTMENT",
              "STATUS",
              "ACTIONS",
            ]}
          />
          <tbody>
            {isLoading && <LoadingRow cols={6} />}
            {!isLoading && users.length === 0 && (
              <EmptyRow cols={6} label="NO USERS FOUND" />
            )}
            {users.map((u, i) => (
              <tr
                key={u.id}
                className="border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors"
                data-ocid={`admin.user.${i + 1}`}
              >
                <td className="px-4 py-3 text-muted-foreground">{u.id}</td>
                <td className="px-4 py-3 text-foreground">{u.displayName}</td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    {roleLabel(u.role)}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {u.department ? departmentLabel(u.department) : "—"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded border",
                      u.isActive
                        ? "text-green-400 border-green-500/30 bg-green-500/10"
                        : "text-muted-foreground border-border bg-muted/30",
                    )}
                  >
                    {u.isActive ? "ACTIVE" : "SUSPENDED"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditUser({ ...u })}
                      className="text-xs font-mono px-2 py-1 rounded border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                      data-ocid={`admin.edit_button.${i + 1}`}
                    >
                      EDIT
                    </button>
                    {u.role !== UserRole.Admin && (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(u)}
                        className="text-xs font-mono px-2 py-1 rounded border border-border text-muted-foreground hover:text-red-400 hover:border-red-500/50 transition-colors"
                        data-ocid={`admin.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User form */}
      <div
        className="rounded border border-border bg-card p-5"
        data-ocid="admin.add_user_panel"
      >
        <h3 className="text-xs font-mono tracking-widest text-foreground uppercase mb-4 flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-primary" />
          ADD NEW USER
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <SectionLabel>Username</SectionLabel>
            <input
              value={form.id}
              onChange={(e) => set("id", e.target.value)}
              placeholder="username"
              className={inputCls}
              data-ocid="admin.add_user.username_input"
            />
          </div>
          <div>
            <SectionLabel>Display Name</SectionLabel>
            <input
              value={form.displayName}
              onChange={(e) => set("displayName", e.target.value)}
              placeholder="Full Name"
              className={inputCls}
              data-ocid="admin.add_user.display_name_input"
            />
          </div>
          <div>
            <SectionLabel>Password</SectionLabel>
            <input
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="••••••••"
              className={inputCls}
              data-ocid="admin.add_user.password_input"
            />
          </div>
          <div>
            <SectionLabel>Role</SectionLabel>
            <select
              value={form.role}
              onChange={(e) => set("role", e.target.value as UserRole)}
              className={selectCls}
              data-ocid="admin.add_user.role_select"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {roleLabel(r)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <SectionLabel>Department</SectionLabel>
            <select
              value={form.department}
              onChange={(e) =>
                set("department", e.target.value as Department | "")
              }
              className={selectCls}
              data-ocid="admin.add_user.department_select"
            >
              <option value="">None</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {departmentLabel(d)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="button"
          disabled={!form.id || !form.password || createUser.isPending}
          onClick={() => createUser.mutate()}
          className="mt-4 flex items-center gap-2 px-4 py-2 rounded bg-primary text-primary-foreground text-xs font-mono tracking-widest hover:opacity-90 disabled:opacity-40 transition-opacity"
          data-ocid="admin.add_user.submit_button"
        >
          {createUser.isPending && <Loader2 className="w-3 h-3 animate-spin" />}
          CREATE USER
        </button>
      </div>

      {/* Edit Modal */}
      {editUser && (
        <Modal
          title={`Edit — ${editUser.id}`}
          onClose={() => setEditUser(null)}
        >
          <div className="px-5 py-4 space-y-3">
            <div>
              <SectionLabel>Display Name</SectionLabel>
              <input
                value={editUser.displayName}
                onChange={(e) =>
                  setEditUser({ ...editUser, displayName: e.target.value })
                }
                className={inputCls}
                data-ocid="admin.edit_user.display_name_input"
              />
            </div>
            <div>
              <SectionLabel>Role</SectionLabel>
              <select
                value={editUser.role}
                onChange={(e) =>
                  setEditUser({ ...editUser, role: e.target.value as UserRole })
                }
                className={selectCls}
                data-ocid="admin.edit_user.role_select"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {roleLabel(r)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <SectionLabel>Department</SectionLabel>
              <select
                value={editUser.department ?? ""}
                onChange={(e) =>
                  setEditUser({
                    ...editUser,
                    department: (e.target.value as Department) || undefined,
                  })
                }
                className={selectCls}
                data-ocid="admin.edit_user.department_select"
              >
                <option value="">None</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {departmentLabel(d)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-3">
              <SectionLabel>Status</SectionLabel>
              <button
                type="button"
                onClick={() =>
                  setEditUser({ ...editUser, isActive: !editUser.isActive })
                }
                className={cn(
                  "px-3 py-1 rounded border text-xs font-mono tracking-widest transition-colors",
                  editUser.isActive
                    ? "border-green-500/40 text-green-400 bg-green-500/10"
                    : "border-border text-muted-foreground",
                )}
                data-ocid="admin.edit_user.status_toggle"
              >
                {editUser.isActive ? "ACTIVE" : "SUSPENDED"}
              </button>
            </div>
          </div>
          <div className="px-5 py-3 border-t border-border flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditUser(null)}
              className="px-4 py-2 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground tracking-widest transition-colors"
              data-ocid="admin.cancel_button"
            >
              CANCEL
            </button>
            <button
              type="button"
              disabled={updateUser.isPending}
              onClick={() => updateUser.mutate()}
              className="flex items-center gap-2 px-4 py-2 rounded bg-primary text-primary-foreground text-xs font-mono tracking-widest hover:opacity-90 disabled:opacity-50 transition-opacity"
              data-ocid="admin.save_button"
            >
              {updateUser.isPending && (
                <Loader2 className="w-3 h-3 animate-spin" />
              )}
              SAVE
            </button>
          </div>
        </Modal>
      )}

      {/* Delete Confirm */}
      {deleteTarget && (
        <Modal title="Delete User?" onClose={() => setDeleteTarget(null)}>
          <div className="px-5 py-4">
            <p className="text-sm font-mono text-muted-foreground">
              Delete{" "}
              <span className="text-foreground">
                {deleteTarget.displayName}
              </span>{" "}
              ({deleteTarget.id})? This cannot be undone.
            </p>
          </div>
          <div className="px-5 py-3 border-t border-border flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="px-4 py-2 rounded border border-border text-xs font-mono text-muted-foreground hover:text-foreground tracking-widest transition-colors"
              data-ocid="admin.cancel_button"
            >
              CANCEL
            </button>
            <button
              type="button"
              disabled={deleteUser.isPending}
              onClick={() => deleteUser.mutate(deleteTarget.id)}
              className="flex items-center gap-2 px-4 py-2 rounded bg-destructive text-destructive-foreground text-xs font-mono tracking-widest hover:opacity-90 disabled:opacity-50 transition-opacity"
              data-ocid="admin.confirm_button"
            >
              {deleteUser.isPending && (
                <Loader2 className="w-3 h-3 animate-spin" />
              )}
              DELETE
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Tab 2: Modules ─────────────────────────────────────────────────────────

function ModulesTab() {
  const { actor } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  const qc = useQueryClient();
  const { data: modules = [], isLoading } = useModules();

  const toggle = useMutation({
    mutationFn: async ({
      department,
      moduleName,
      enabled,
    }: {
      department: Department;
      moduleName: string;
      enabled: boolean;
    }) => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      return actor.toggleModule(sessionId, department, moduleName, !enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["module-states"] }),
  });

  return (
    <div data-ocid="admin.modules_panel">
      <div className="rounded border border-border bg-card overflow-x-auto">
        <table className="w-full text-sm font-mono min-w-[480px]">
          <TableHead
            cols={[
              "MODULE NAME",
              "DEPARTMENT",
              "STATUS",
              "LAST UPDATED",
              "TOGGLE",
            ]}
          />
          <tbody>
            {isLoading && <LoadingRow cols={5} />}
            {!isLoading && modules.length === 0 && (
              <EmptyRow cols={5} label="NO MODULES REGISTERED" />
            )}
            {modules.map((mod, i) => (
              <tr
                key={`${mod.department}-${mod.moduleName}`}
                className="border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors"
                data-ocid={`admin.module.${i + 1}`}
              >
                <td className="px-4 py-3 text-foreground">{mod.moduleName}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {departmentLabel(mod.department)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded border",
                      mod.enabled
                        ? "text-green-400 border-green-500/30 bg-green-500/10"
                        : "text-muted-foreground border-border bg-muted/30",
                    )}
                  >
                    {mod.enabled ? "ACTIVE" : "INACTIVE"}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">
                  {formatRelativeTime(mod.updatedAt)}
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      toggle.mutate({
                        department: mod.department,
                        moduleName: mod.moduleName,
                        enabled: mod.enabled,
                      })
                    }
                    className={cn(
                      "text-xs font-mono px-3 py-1 rounded border tracking-widest transition-colors",
                      mod.enabled
                        ? "border-red-500/40 text-red-400 hover:bg-red-500/10"
                        : "border-green-500/40 text-green-400 hover:bg-green-500/10",
                    )}
                    data-ocid={`admin.toggle_module.${i + 1}`}
                  >
                    {mod.enabled ? "DISABLE" : "ENABLE"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Tab 3: Logs ────────────────────────────────────────────────────────────

function LogsTab() {
  const { data: logs = [], isLoading } = useLogs();
  const [filter, setFilter] = useState<LogFilter>("all");

  const filtered =
    filter === "all" ? logs : logs.filter((l) => l.logType === filter);

  const levelClass = (logType: LogType) => {
    if (logType === LogType.Error_) return "text-red-400";
    if (logType === LogType.Alert) return "text-amber-400";
    if (logType === LogType.System) return "text-primary";
    if (logType === LogType.Command) return "text-accent";
    return "text-muted-foreground";
  };

  return (
    <div className="space-y-3" data-ocid="admin.logs_panel">
      <div className="flex items-center gap-3">
        <SectionLabel>Filter:</SectionLabel>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as LogFilter)}
          className="bg-background border border-input rounded px-3 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:border-primary"
          data-ocid="admin.logs.filter_select"
        >
          <option value="all">All Types</option>
          {Object.values(LogType).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <span className="text-xs font-mono text-muted-foreground">
          {filtered.length} entries
        </span>
      </div>

      <div
        className="rounded border border-border bg-card overflow-y-auto max-h-[520px]"
        data-ocid="admin.logs.list"
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center py-10 text-xs font-mono text-muted-foreground"
            data-ocid="admin.logs.loading_state"
          >
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
            LOADING LOGS...
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="py-10 text-center text-xs font-mono text-muted-foreground"
            data-ocid="admin.logs.empty_state"
          >
            NO LOGS FOUND
          </div>
        ) : (
          filtered.map((log, i) => (
            <div
              key={String(log.id)}
              className="flex gap-3 px-4 py-2.5 border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors"
              data-ocid={`admin.log.${i + 1}`}
            >
              <span className="text-xs font-mono text-muted-foreground w-20 flex-shrink-0 tabular-nums">
                {formatRelativeTime(log.timestamp)}
              </span>
              <span
                className={cn(
                  "text-xs font-mono w-20 flex-shrink-0",
                  levelClass(log.logType),
                )}
              >
                {log.logType}
              </span>
              <span className="text-xs font-mono text-foreground min-w-0 break-words">
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ── Tab 4: Activity ────────────────────────────────────────────────────────

function ActivityTab() {
  const { data: activity = [], isLoading } = useActivity();

  return (
    <div data-ocid="admin.activity_panel">
      <div
        className="rounded border border-border bg-card overflow-y-auto max-h-[560px]"
        data-ocid="admin.activity.list"
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center py-10 text-xs font-mono text-muted-foreground"
            data-ocid="admin.activity.loading_state"
          >
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
            LOADING ACTIVITY...
          </div>
        ) : activity.length === 0 ? (
          <div
            className="py-10 text-center text-xs font-mono text-muted-foreground"
            data-ocid="admin.activity.empty_state"
          >
            NO RECENT ACTIVITY
          </div>
        ) : (
          activity.map((entry, i) => (
            <div
              key={String(entry.id)}
              className="flex items-start gap-4 px-4 py-3 border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors"
              data-ocid={`admin.activity.${i + 1}`}
            >
              <span className="text-xs font-mono text-primary w-16 flex-shrink-0 tabular-nums">
                {formatRelativeTime(entry.timestamp)}
              </span>
              <span className="text-xs font-mono text-muted-foreground w-24 flex-shrink-0 truncate">
                {entry.userId}
              </span>
              <span className="text-xs font-mono text-foreground min-w-0 break-words">
                {entry.action}
                {entry.details && (
                  <span className="text-muted-foreground ml-2">
                    — {entry.details}
                  </span>
                )}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ── Main Admin Portal ──────────────────────────────────────────────────────

const TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "users", label: "Users", icon: Users },
  { id: "modules", label: "Modules", icon: ToggleLeft },
  { id: "logs", label: "Logs", icon: FileText },
  { id: "activity", label: "Activity", icon: Activity },
];

export default function AdminPortal() {
  const [tab, setTab] = useState<AdminTab>("users");

  return (
    <div className="min-h-full bg-background p-4 md:p-6" data-ocid="admin.page">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-lg font-display font-bold text-foreground tracking-widest uppercase flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Admin Control Portal
        </h1>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          SARVATRA HIS — System Administration
        </p>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 mb-6 border-b border-border"
        data-ocid="admin.tabs"
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-mono tracking-wide border-b-2 -mb-px transition-colors",
              tab === id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
            data-ocid={`admin.tab.${id}`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "users" && <UsersTab />}
      {tab === "modules" && <ModulesTab />}
      {tab === "logs" && <LogsTab />}
      {tab === "activity" && <ActivityTab />}

      {/* Footer */}
      <p className="mt-10 text-center text-xs font-mono text-muted-foreground tracking-widest">
        © {new Date().getFullYear()} DEVELOPED BY INVARA GROUP OF INDUSTRIES
      </p>
    </div>
  );
}
