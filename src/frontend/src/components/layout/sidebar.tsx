import { Department, UserRole } from "@/backend";
import { cn, departmentLabel, roleColor, roleLabel } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bot,
  Brain,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Crosshair,
  LayoutDashboard,
  Navigation,
  Radio,
  Shield,
  Zap,
} from "lucide-react";
import { useState } from "react";

interface NavSection {
  id: string;
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
}

const NAV_ITEMS: NavSection[] = [
  {
    id: "master",
    label: "MASTER CTRL",
    path: "/dashboard/master",
    icon: LayoutDashboard,
    roles: [UserRole.Admin, UserRole.MissionDirector, UserRole.Viewer],
  },
  {
    id: "mission-director",
    label: "MISSION DIR.",
    path: "/dashboard/mission-director",
    icon: Crosshair,
    roles: [UserRole.Admin, UserRole.MissionDirector, UserRole.Viewer],
  },
  {
    id: "navigation",
    label: "NAVIGATION",
    path: "/dashboard/navigation",
    icon: Navigation,
    roles: [UserRole.Admin, UserRole.Engineer, UserRole.Viewer],
  },
  {
    id: "systems",
    label: "SYSTEMS ENG.",
    path: "/dashboard/systems",
    icon: Cpu,
    roles: [UserRole.Admin, UserRole.Engineer, UserRole.Viewer],
  },
  {
    id: "power",
    label: "POWER THERMAL",
    path: "/dashboard/power",
    icon: Zap,
    roles: [UserRole.Admin, UserRole.Engineer, UserRole.Viewer],
  },
  {
    id: "robotics",
    label: "ROBOTICS CTRL",
    path: "/dashboard/robotics",
    icon: Bot,
    roles: [UserRole.Admin, UserRole.Engineer, UserRole.Viewer],
  },
  {
    id: "communications",
    label: "COMMS & DATA",
    path: "/dashboard/communications",
    icon: Radio,
    roles: [UserRole.Admin, UserRole.Engineer, UserRole.Viewer],
  },
  {
    id: "ai-software",
    label: "AI & SOFTWARE",
    path: "/dashboard/ai-software",
    icon: Brain,
    roles: [
      UserRole.Admin,
      UserRole.Engineer,
      UserRole.MissionDirector,
      UserRole.Viewer,
    ],
  },
  {
    id: "admin",
    label: "ADMIN PORTAL",
    path: "/admin",
    icon: Shield,
    roles: [UserRole.Admin],
  },
];

export function Sidebar() {
  const user = useAuthStore((s) => s.user);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const visibleItems = NAV_ITEMS.filter((item) =>
    item.roles.includes(user.role),
  );

  return (
    <aside
      className={cn(
        "flex flex-col h-full border-r border-border transition-all duration-300",
        collapsed ? "w-14" : "w-60",
      )}
      style={{ background: "#07070f" }}
      data-ocid="sidebar.panel"
    >
      {/* Logo area */}
      <div
        className="flex items-center justify-between px-3 py-4 border-b"
        style={{ borderColor: "#FF6B0033" }}
      >
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center flex-shrink-0 font-bold text-xs"
              style={{ background: "#FF6B00", color: "#07070f" }}
            >
              S
            </div>
            <div className="min-w-0">
              <span
                className="block text-xs font-display font-bold tracking-widest truncate"
                style={{ color: "#FF6B00" }}
              >
                SARVATRA HIS
              </span>
              <span
                className="block text-xs font-mono"
                style={{ color: "#FF6B0088" }}
              >
                ISRO ✦
              </span>
            </div>
          </div>
        )}
        {collapsed && (
          <div
            className="w-7 h-7 rounded-sm flex items-center justify-center mx-auto font-bold text-xs"
            style={{ background: "#FF6B00", color: "#07070f" }}
          >
            S
          </div>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="transition-colors flex-shrink-0 ml-1"
          style={{ color: "#FF6B0077" }}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          data-ocid="sidebar.toggle"
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Nav items */}
      <nav
        className="flex-1 py-3 overflow-y-auto overflow-x-hidden"
        aria-label="Department navigation"
      >
        <div className="space-y-0.5 px-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentPath === item.path ||
              (item.path !== "/dashboard/master" &&
                currentPath.startsWith(item.path));
            const isAdminItem = item.id === "admin";

            return (
              <Link
                key={item.id}
                to={item.path}
                className={cn(
                  "flex items-center gap-2.5 px-2 py-2 rounded-sm text-xs font-mono tracking-widest transition-smooth group min-w-0",
                  isActive
                    ? isAdminItem
                      ? "text-red-300"
                      : ""
                    : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  isAdminItem && !isActive && "hover:text-red-400",
                )}
                style={
                  isActive && !isAdminItem
                    ? {
                        background: "#FF6B0018",
                        border: "1px solid #FF6B0044",
                        color: "#FF6B00",
                      }
                    : isActive && isAdminItem
                      ? {
                          background: "rgba(239,68,68,0.15)",
                          border: "1px solid rgba(239,68,68,0.3)",
                        }
                      : undefined
                }
                title={collapsed ? item.label : undefined}
                data-ocid={`sidebar.nav.${item.id}`}
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* SITARA status + user info footer */}
      <div className="border-t" style={{ borderColor: "#FF6B0033" }}>
        {/* SITARA ENABLED indicator */}
        {!collapsed && (
          <div
            className="px-3 py-2 border-b"
            style={{ borderColor: "#FF6B0022" }}
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full pulse-alert flex-shrink-0"
                style={{ background: "#FF6B00" }}
              />
              <span
                className="text-xs font-mono font-bold tracking-widest"
                style={{ color: "#FF6B00" }}
              >
                SITARA ENABLED
              </span>
            </div>
            <p
              className="text-xs font-mono mt-0.5"
              style={{ color: "#FF6B0066" }}
            >
              v7 · 6D SIM ACTIVE
            </p>
          </div>
        )}
        <div className="p-3">
          {!collapsed ? (
            <div className="space-y-1">
              <p className="text-xs font-mono text-foreground truncate">
                {user.displayName}
              </p>
              <div className="flex items-center gap-1.5">
                <span
                  className="text-xs font-mono px-1.5 py-0.5 rounded-sm"
                  style={{
                    color: roleColor(user.role),
                    backgroundColor: `${roleColor(user.role)}18`,
                  }}
                >
                  {roleLabel(user.role)}
                </span>
              </div>
              {user.department && (
                <p className="text-xs font-mono text-muted-foreground truncate">
                  {departmentLabel(user.department)}
                </p>
              )}
            </div>
          ) : (
            <div className="flex justify-center">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  backgroundColor: roleColor(user.role),
                  color: "#0a0f1a",
                }}
              >
                {user.displayName.charAt(0).toUpperCase()}
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
