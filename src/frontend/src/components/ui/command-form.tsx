import { CommandStatus as CommandStatusEnum, UserRole } from "@/backend";
import type { Command, CommandStatus, Department } from "@/backend";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";
import { AlertTriangle, ChevronDown, Send } from "lucide-react";
import { useState } from "react";

interface CommandFormProps {
  department: Department;
  onSubmit: (command: string, parameters: string | null) => Promise<void>;
  recentCommands?: Command[];
  className?: string;
}

const STATUS_COLORS: Record<CommandStatus, string> = {
  [CommandStatusEnum.Pending]: "text-amber-400",
  [CommandStatusEnum.Executing]: "text-primary",
  [CommandStatusEnum.Completed]: "text-green-400",
  [CommandStatusEnum.Failed]: "text-red-400",
  [CommandStatusEnum.Overridden]: "text-muted-foreground",
};

export function CommandForm({
  department,
  onSubmit,
  recentCommands,
  className,
}: CommandFormProps) {
  const user = useAuthStore((s) => s.user);
  const [command, setCommand] = useState("");
  const [parameters, setParameters] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canIssue =
    user?.role === UserRole.Admin ||
    user?.role === UserRole.Engineer ||
    user?.role === UserRole.MissionDirector;

  if (!canIssue) {
    return (
      <div
        className={cn(
          "rounded-sm border border-muted p-4 text-center",
          className,
        )}
      >
        <p className="text-xs font-mono text-muted-foreground">
          READ-ONLY ACCESS — Command issuance requires ENGINEER role or higher.
        </p>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!command.trim()) return;
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(command.trim(), parameters.trim() || null);
      setCommand("");
      setParameters("");
      setConfirming(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Command failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="rounded-sm border border-border bg-card p-4 space-y-3">
        <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
          {"Issue Command // "}
          {department}
        </p>

        <div className="space-y-2">
          <input
            type="text"
            value={command}
            onChange={(e) => {
              setCommand(e.target.value);
              setConfirming(false);
            }}
            placeholder="COMMAND_IDENTIFIER"
            className="w-full bg-background border border-input rounded-sm px-3 py-2 text-sm font-mono text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            data-ocid="command.input"
          />
          <input
            type="text"
            value={parameters}
            onChange={(e) => setParameters(e.target.value)}
            placeholder="parameters (optional)"
            className="w-full bg-background border border-input rounded-sm px-3 py-2 text-sm font-mono text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
            data-ocid="command.parameters_input"
          />
        </div>

        {error && (
          <p className="text-xs font-mono text-red-400 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            {error}
          </p>
        )}

        {confirming && (
          <div className="rounded-sm border border-amber-400 border-opacity-50 bg-amber-950 p-3">
            <p className="text-xs font-mono text-amber-300">
              ⚠ CONFIRM COMMAND: <span className="font-bold">{command}</span>
              {parameters && ` [${parameters}]`}
            </p>
          </div>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!command.trim() || submitting}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono tracking-widest uppercase transition-smooth",
              "border disabled:opacity-50 disabled:cursor-not-allowed",
              confirming
                ? "bg-amber-500 border-amber-400 text-black hover:bg-amber-400"
                : "bg-primary border-primary text-primary-foreground hover:opacity-90",
            )}
            data-ocid={
              confirming ? "command.confirm_button" : "command.submit_button"
            }
          >
            <Send className="w-3 h-3" />
            {submitting
              ? "TRANSMITTING..."
              : confirming
                ? "CONFIRM EXECUTE"
                : "ISSUE COMMAND"}
          </button>
          {confirming && (
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="px-4 py-2 rounded-sm border border-border text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-smooth"
              data-ocid="command.cancel_button"
            >
              ABORT
            </button>
          )}
        </div>
      </div>

      {recentCommands && recentCommands.length > 0 && (
        <div className="rounded-sm border border-border bg-card">
          <div className="flex items-center justify-between px-4 py-2 border-b border-border">
            <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
              Recent Commands
            </p>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="divide-y divide-border">
            {recentCommands.slice(0, 5).map((cmd, i) => (
              <div
                key={String(cmd.id)}
                className="flex items-center justify-between px-4 py-2 text-xs font-mono"
                data-ocid={`command.item.${i + 1}`}
              >
                <span className="text-foreground truncate flex-1 mr-4">
                  {cmd.command}
                </span>
                <span
                  className={cn("flex-shrink-0", STATUS_COLORS[cmd.status])}
                >
                  {cmd.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
