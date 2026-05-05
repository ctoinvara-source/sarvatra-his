import { useAuth } from "@/hooks/use-auth";
import { cn, roleColor, roleLabel } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";
import { useNavigate } from "@tanstack/react-router";
import { Bell, ChevronDown, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

function UTCClock() {
  const [time, setTime] = useState(() => {
    const iso = new Date().toISOString();
    return `${iso.replace("T", " ").split(".")[0]} UTC`;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const iso = new Date().toISOString();
      setTime(`${iso.replace("T", " ").split(".")[0]} UTC`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="text-xs font-mono text-muted-foreground tracking-widest"
      data-ocid="header.clock"
    >
      {time}
    </span>
  );
}

export function Header() {
  const user = useAuthStore((s) => s.user);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!user) return null;

  const handleLogout = async () => {
    await logout();
    navigate({ to: "/login" });
  };

  return (
    <header
      className="h-12 flex items-center justify-between px-4 border-b flex-shrink-0"
      style={{ background: "#07070f", borderColor: "#FF6B0033" }}
      data-ocid="header.panel"
    >
      {/* Left: ISRO branding */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span
            className="text-sm font-display font-bold tracking-widest"
            style={{ color: "#FF6B00" }}
          >
            ISRO ✦
          </span>
          <span
            className="px-2 py-0.5 text-xs font-mono font-bold rounded border"
            style={{
              color: "#FF6B00",
              borderColor: "#FF6B0044",
              background: "#FF6B0011",
            }}
          >
            SARVATRA HIS v7
          </span>
          <span className="text-muted-foreground opacity-30">{"//"}</span>
          <span className="text-xs font-mono text-muted-foreground tracking-widest hidden sm:block">
            MISSION CONTROL
          </span>
        </div>
        <div className="h-3 w-px bg-border hidden md:block" />
        <UTCClock />
      </div>

      {/* Right: Status + User */}
      <div className="flex items-center gap-3">
        {/* System status indicators */}
        <div
          className="flex items-center gap-1.5"
          data-ocid="header.status_indicators"
        >
          <span className="text-xs font-mono text-muted-foreground hidden sm:block">
            SYS
          </span>
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#00ff88" }}
            title="System Online"
          />
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#00D4FF" }}
            title="Comms Active"
          />
          <span
            className="w-2 h-2 rounded-full pulse-alert"
            style={{ background: "#FF6B00" }}
            title="SITARA Active"
          />
        </div>

        <div className="h-3 w-px bg-border" />

        {/* Alerts bell */}
        <button
          type="button"
          className="text-muted-foreground hover:text-foreground transition-colors relative"
          aria-label="View alerts"
          data-ocid="header.alerts_button"
        >
          <Bell className="w-4 h-4" />
        </button>

        <div className="h-3 w-px bg-border" />

        {/* User dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 text-xs font-mono text-foreground hover:text-primary transition-colors"
            data-ocid="header.user_menu"
          >
            <div
              className="w-5 h-5 rounded-sm flex items-center justify-center text-xs font-bold"
              style={{
                backgroundColor: roleColor(user.role),
                color: "#0a0f1a",
              }}
            >
              {user.displayName.charAt(0).toUpperCase()}
            </div>
            <span className="hidden sm:block truncate max-w-24">
              {user.displayName}
            </span>
            <span
              className="hidden sm:block text-xs px-1 rounded"
              style={{ color: roleColor(user.role) }}
            >
              {roleLabel(user.role)}
            </span>
            <ChevronDown
              className={cn(
                "w-3 h-3 transition-transform",
                dropdownOpen && "rotate-180",
              )}
            />
          </button>

          {dropdownOpen && (
            <div
              className="absolute right-0 top-full mt-1 w-44 rounded-sm border bg-popover shadow-elevated z-50"
              style={{ borderColor: "#FF6B0033" }}
              data-ocid="header.user_dropdown"
            >
              <div
                className="px-3 py-2 border-b"
                style={{ borderColor: "#FF6B0022" }}
              >
                <p className="text-xs font-mono text-foreground">
                  {user.displayName}
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  {user.id}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-mono text-muted-foreground hover:text-red-400 hover:bg-red-950 transition-colors"
                data-ocid="header.logout_button"
              >
                <LogOut className="w-3 h-3" />
                LOGOUT
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
