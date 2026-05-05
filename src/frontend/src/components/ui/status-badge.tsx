import { cn } from "@/lib/utils";

type StatusType =
  | "operational"
  | "warning"
  | "critical"
  | "offline"
  | "info"
  | "pending";

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  pulse?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<
  StatusType,
  { dot: string; text: string; bg: string; label: string }
> = {
  operational: {
    dot: "bg-green-400",
    text: "text-green-400",
    bg: "bg-green-400 bg-opacity-10",
    label: "OPERATIONAL",
  },
  warning: {
    dot: "bg-amber-400",
    text: "text-amber-400",
    bg: "bg-amber-400 bg-opacity-10",
    label: "WARNING",
  },
  critical: {
    dot: "bg-red-400",
    text: "text-red-400",
    bg: "bg-red-400 bg-opacity-10",
    label: "CRITICAL",
  },
  offline: {
    dot: "bg-muted-foreground",
    text: "text-muted-foreground",
    bg: "bg-muted",
    label: "OFFLINE",
  },
  info: {
    dot: "bg-primary",
    text: "text-primary",
    bg: "bg-primary bg-opacity-10",
    label: "INFO",
  },
  pending: {
    dot: "bg-amber-300",
    text: "text-amber-300",
    bg: "bg-amber-300 bg-opacity-10",
    label: "PENDING",
  },
};

export function StatusBadge({
  status,
  label,
  pulse,
  className,
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono tracking-widest uppercase",
        config.bg,
        config.text,
        className,
      )}
      data-ocid={`status-badge.${status}`}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full flex-shrink-0",
          config.dot,
          pulse && "animate-pulse-alert",
        )}
      />
      {label ?? config.label}
    </span>
  );
}

interface SystemStatusDotProps {
  status: StatusType;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function SystemStatusDot({
  status,
  size = "md",
  className,
}: SystemStatusDotProps) {
  const config = STATUS_CONFIG[status];
  const sizes = { sm: "w-2 h-2", md: "w-2.5 h-2.5", lg: "w-3 h-3" };
  return (
    <span
      className={cn(
        "rounded-full inline-block flex-shrink-0",
        config.dot,
        sizes[size],
        status === "critical" && "animate-pulse-alert",
        className,
      )}
    />
  );
}
