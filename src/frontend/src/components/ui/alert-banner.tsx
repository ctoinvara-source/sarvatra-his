import type { AlertSeverity } from "@/backend";
import { AlertSeverity as AlertSeverityEnum } from "@/backend";
import { cn } from "@/lib/utils";
import { AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { useState } from "react";

interface AlertBannerProps {
  severity: AlertSeverity;
  title: string;
  message: string;
  dismissable?: boolean;
  onDismiss?: () => void;
  className?: string;
  "data-ocid"?: string;
}

const SEVERITY_CONFIG = {
  [AlertSeverityEnum.Critical]: {
    bg: "bg-red-950",
    border: "border-red-500 border-opacity-60",
    text: "text-red-200",
    title: "text-red-300",
    icon: AlertCircle,
    iconColor: "text-red-400",
  },
  [AlertSeverityEnum.Warning]: {
    bg: "bg-amber-950",
    border: "border-amber-500 border-opacity-50",
    text: "text-amber-200",
    title: "text-amber-300",
    icon: AlertTriangle,
    iconColor: "text-amber-400",
  },
  [AlertSeverityEnum.Info]: {
    bg: "bg-primary bg-opacity-5",
    border: "border-primary border-opacity-30",
    text: "text-foreground",
    title: "text-primary",
    icon: Info,
    iconColor: "text-primary",
  },
};

export function AlertBanner({
  severity,
  title,
  message,
  dismissable = true,
  onDismiss,
  className,
  "data-ocid": dataOcid,
}: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const config = SEVERITY_CONFIG[severity];
  const Icon = config.icon;

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-sm border p-3",
        config.bg,
        config.border,
        severity === AlertSeverityEnum.Critical && "shadow-alert",
        className,
      )}
      role="alert"
      data-ocid={dataOcid ?? "alert.banner"}
    >
      <Icon className={cn("w-4 h-4 mt-0.5 flex-shrink-0", config.iconColor)} />
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-xs font-mono font-bold tracking-widest uppercase",
            config.title,
          )}
        >
          {title}
        </p>
        <p className={cn("text-xs mt-0.5 font-mono", config.text)}>{message}</p>
      </div>
      {dismissable && (
        <button
          type="button"
          onClick={handleDismiss}
          className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
          aria-label="Dismiss alert"
          data-ocid="alert.close_button"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

interface AlertListProps {
  alerts: Array<{
    id: bigint;
    severity: AlertSeverity;
    title: string;
    message: string;
    acknowledged: boolean;
  }>;
  onAcknowledge?: (id: bigint) => void;
  className?: string;
}

export function AlertList({
  alerts,
  onAcknowledge,
  className,
}: AlertListProps) {
  const active = alerts.filter((a) => !a.acknowledged);
  if (active.length === 0) return null;

  return (
    <div className={cn("space-y-2", className)}>
      {active.map((alert) => (
        <AlertBanner
          key={String(alert.id)}
          severity={alert.severity}
          title={alert.title}
          message={alert.message}
          dismissable={!!onAcknowledge}
          onDismiss={() => onAcknowledge?.(alert.id)}
          data-ocid={`alert.item.${String(alert.id)}`}
        />
      ))}
    </div>
  );
}
