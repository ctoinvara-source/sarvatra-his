import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface TelemetryCardProps {
  title: string;
  subtitle?: string;
  value?: string | number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  status?: "operational" | "warning" | "critical" | "offline";
  children?: ReactNode;
  className?: string;
  "data-ocid"?: string;
}

const TREND_ICONS = {
  up: "↑",
  down: "↓",
  stable: "→",
};

const TREND_COLORS = {
  up: "text-green-400",
  down: "text-red-400",
  stable: "text-muted-foreground",
};

const STATUS_BORDERS = {
  operational: "border-green-500 border-opacity-30",
  warning: "border-amber-400 border-opacity-40",
  critical: "border-red-400 border-opacity-50",
  offline: "border-muted",
};

export function TelemetryCard({
  title,
  subtitle,
  value,
  unit,
  trend,
  status = "operational",
  children,
  className,
  "data-ocid": dataOcid,
}: TelemetryCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-sm border bg-card backdrop-blur-sm p-4",
        "shadow-elevated overflow-hidden",
        STATUS_BORDERS[status],
        className,
      )}
      data-ocid={dataOcid ?? "telemetry.card"}
    >
      {/* Subtle top accent line */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-px",
          status === "operational" && "bg-green-500 opacity-40",
          status === "warning" && "bg-amber-400 opacity-50",
          status === "critical" && "bg-red-400 opacity-60",
          status === "offline" && "bg-muted",
        )}
      />

      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground opacity-60 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {trend && (
          <span className={cn("text-sm font-mono", TREND_COLORS[trend])}>
            {TREND_ICONS[trend]}
          </span>
        )}
      </div>

      {value !== undefined && (
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-2xl font-display font-bold text-foreground tabular-nums">
            {typeof value === "number" ? value.toFixed(2) : value}
          </span>
          {unit && (
            <span className="text-xs font-mono text-muted-foreground tracking-wide">
              {unit}
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  );
}

interface TelemetryGridProps {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  className?: string;
}

export function TelemetryGrid({
  children,
  cols = 3,
  className,
}: TelemetryGridProps) {
  return (
    <div
      className={cn(
        "grid gap-3",
        cols === 2 && "grid-cols-1 sm:grid-cols-2",
        cols === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        cols === 4 && "grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
