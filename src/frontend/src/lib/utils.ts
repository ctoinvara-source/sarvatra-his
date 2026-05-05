import { Department, UserRole } from "@/backend";
import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(timestamp: bigint | number): string {
  const ms =
    typeof timestamp === "bigint" ? Number(timestamp) / 1_000_000 : timestamp;
  const date = new Date(ms);
  return date
    .toISOString()
    .replace("T", " ")
    .replace(/\.\d{3}Z$/, " UTC");
}

export function formatRelativeTime(timestamp: bigint | number): string {
  const ms =
    typeof timestamp === "bigint" ? Number(timestamp) / 1_000_000 : timestamp;
  const diff = Date.now() - ms;
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function departmentLabel(dept: Department): string {
  const labels: Record<Department, string> = {
    [Department.MissionDirector]: "Mission Director",
    [Department.Navigation]: "Navigation & Flight",
    [Department.SystemsEngineering]: "Systems Engineering",
    [Department.PowerThermal]: "Power & Thermal",
    [Department.Robotics]: "Robotics & Control",
    [Department.Communications]: "Communications & Data",
    [Department.AISoftware]: "AI & Software",
  };
  return labels[dept] ?? dept;
}

export function roleLabel(role: UserRole): string {
  const labels: Record<UserRole, string> = {
    [UserRole.Admin]: "ADMIN",
    [UserRole.MissionDirector]: "MISSION DIR.",
    [UserRole.Engineer]: "ENGINEER",
    [UserRole.Viewer]: "VIEWER",
  };
  return labels[role] ?? role;
}

export function roleColor(role: UserRole): string {
  const colors: Record<UserRole, string> = {
    [UserRole.Admin]: "#ff3333",
    [UserRole.MissionDirector]: "#00d4ff",
    [UserRole.Engineer]: "#00ff88",
    [UserRole.Viewer]: "#8888aa",
  };
  return colors[role] ?? "#8888aa";
}

export function departmentPath(dept: Department): string {
  const paths: Record<Department, string> = {
    [Department.MissionDirector]: "/dashboard/mission-director",
    [Department.Navigation]: "/dashboard/navigation",
    [Department.SystemsEngineering]: "/dashboard/systems",
    [Department.PowerThermal]: "/dashboard/power",
    [Department.Robotics]: "/dashboard/robotics",
    [Department.Communications]: "/dashboard/communications",
    [Department.AISoftware]: "/dashboard/ai-software",
  };
  return paths[dept] ?? "/dashboard";
}

export function roleDashboardPath(role: UserRole, dept?: Department): string {
  if (role === UserRole.Admin || role === UserRole.MissionDirector) {
    return "/dashboard/master";
  }
  if (dept) return departmentPath(dept);
  return "/dashboard/master";
}
