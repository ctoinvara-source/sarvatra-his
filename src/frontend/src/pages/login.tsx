import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Loader2,
  Shield,
} from "lucide-react";
import { useEffect, useState } from "react";

const DEMO_ACCOUNT_GROUPS = [
  {
    label: "👑 Admin Access",
    accounts: [
      {
        username: "admin",
        password: "admin123",
        role: "ADMIN",
        displayName: "Administrator",
      },
    ],
  },
  {
    label: "🧑‍🚀 Team Members",
    accounts: [
      {
        username: "bhargav",
        password: "sarvatra1",
        role: "CTO",
        displayName: "K Bhargav Raju",
      },
      {
        username: "suhas",
        password: "sarvatra2",
        role: "CEO",
        displayName: "Suhas P",
      },
      {
        username: "pramath",
        password: "sarvatra3",
        role: "CHAIRMAN",
        displayName: "KC Pramath Setty",
      },
      {
        username: "vedant",
        password: "sarvatra4",
        role: "NAVIGATION",
        displayName: "R Vedant",
      },
      {
        username: "devesh",
        password: "sarvatra5",
        role: "POWER",
        displayName: "V Devesh Prasad",
      },
      {
        username: "harigowda",
        password: "sarvatra6",
        role: "ROBOTICS",
        displayName: "Harigowda V",
      },
      {
        username: "kalpith",
        password: "sarvatra7",
        role: "AI ENGINEER",
        displayName: "Kalpith S Gowripur",
      },
      {
        username: "prithvi",
        password: "sarvatra8",
        role: "COMMUNICATIONS",
        displayName: "Prithvi",
      },
    ],
  },
];

export default function LoginPage() {
  const { login, isLoading, error, isAuthenticated, user, isActorReady } =
    useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showCredentials, setShowCredentials] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const path = user.department
        ? `/dashboard/${user.department === "MissionDirector" ? "mission-director" : user.department.toLowerCase()}`
        : "/dashboard/master";
      navigate({ to: path });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!username.trim() || !password.trim()) {
      setLocalError("Username and password are required.");
      return;
    }
    const redirectPath = await login(username.trim(), password);
    if (redirectPath) {
      navigate({ to: redirectPath });
    }
  };

  const fillCredentials = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setLocalError(null);
  };

  const displayError = error ?? localError;

  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center p-4"
      data-ocid="login.page"
    >
      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="w-full max-w-sm relative z-10">
        {/* Logo / Identity */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-sm border-2 border-primary flex items-center justify-center shadow-elevated">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full" />
            </div>
          </div>
          <h1 className="text-xl font-display font-bold text-foreground tracking-widest">
            SARVATRA
          </h1>
          <p className="text-xs font-mono text-muted-foreground tracking-widest mt-1">
            HYBRID INTELLIGENCE SYSTEM
          </p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                isActorReady ? "bg-green-400" : "bg-amber-400 animate-pulse",
              )}
            />
            <span className="text-xs font-mono text-muted-foreground">
              {isActorReady ? "SYSTEM ONLINE" : "CONNECTING..."}
            </span>
          </div>
        </div>

        {/* Login form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-sm border border-border bg-card p-6 space-y-4 shadow-elevated"
          data-ocid="login.form"
        >
          <div className="border-b border-border pb-3 mb-4">
            <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
              Authentication Required
            </p>
          </div>

          {displayError && (
            <div
              className="flex items-start gap-2 rounded-sm border border-red-500 border-opacity-40 bg-red-950 px-3 py-2"
              role="alert"
              data-ocid="login.error_state"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs font-mono text-red-300">{displayError}</p>
            </div>
          )}

          <div className="space-y-1">
            <label
              htmlFor="username"
              className="text-xs font-mono text-muted-foreground tracking-widest uppercase"
            >
              User Identifier
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              className="w-full bg-background border border-input rounded-sm px-3 py-2.5 text-sm font-mono text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              data-ocid="login.username_input"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="password"
              className="text-xs font-mono text-muted-foreground tracking-widest uppercase"
            >
              Access Code
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-background border border-input rounded-sm px-3 py-2.5 pr-10 text-sm font-mono text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                data-ocid="login.password_input"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
                data-ocid="login.toggle_password"
              >
                {showPassword ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !isActorReady}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-2.5 rounded-sm",
              "text-xs font-mono tracking-widest uppercase transition-smooth",
              "border border-primary bg-primary text-primary-foreground",
              "hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed",
            )}
            data-ocid="login.submit_button"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                AUTHENTICATING...
              </>
            ) : (
              "INITIATE AUTHENTICATION"
            )}
          </button>

          <p className="text-center text-xs font-mono text-muted-foreground pt-2">
            "UNAUTHORIZED ACCESS IS PROHIBITED."
          </p>
        </form>

        {/* Demo Credentials Panel */}
        <div
          className="mt-4 rounded-sm border border-border bg-card"
          data-ocid="login.demo_credentials.panel"
        >
          {/* Collapsible header */}
          <button
            type="button"
            onClick={() => setShowCredentials((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            aria-expanded={showCredentials}
            data-ocid="login.demo_credentials.toggle"
          >
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs font-mono text-accent tracking-widest uppercase">
                Default Access Accounts
              </span>
            </div>
            {showCredentials ? (
              <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>

          {showCredentials && (
            <div
              className="border-t border-border"
              data-ocid="login.demo_credentials.content"
            >
              {/* Column headers */}
              <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-3 px-4 py-2 border-b border-border">
                <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase opacity-60">
                  Name / User
                </span>
                <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase opacity-60">
                  Password
                </span>
                <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase opacity-60">
                  Role
                </span>
                <span className="sr-only">Action</span>
              </div>

              {/* Grouped account rows */}
              {(() => {
                let globalIndex = 0;
                return DEMO_ACCOUNT_GROUPS.map((group) => (
                  <div key={group.label}>
                    {/* Group header */}
                    <div className="px-4 py-1.5 bg-muted/30 border-b border-border">
                      <span className="text-xs font-mono text-accent tracking-widest uppercase opacity-80">
                        {group.label}
                      </span>
                    </div>
                    {group.accounts.map((acct) => {
                      globalIndex += 1;
                      const idx = globalIndex;
                      return (
                        <div
                          key={acct.username}
                          className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-x-3 px-4 py-2.5 border-b border-border last:border-b-0 hover:bg-muted/40"
                          data-ocid={`login.demo_credentials.item.${idx}`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-mono text-foreground truncate">
                              {acct.displayName}
                            </p>
                            <p className="text-xs font-mono text-primary opacity-80 truncate">
                              {acct.username}
                            </p>
                          </div>
                          <span className="text-xs font-mono text-foreground opacity-70 tracking-wider whitespace-nowrap">
                            {acct.password}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                            {acct.role}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              fillCredentials(acct.username, acct.password)
                            }
                            className={cn(
                              "text-xs font-mono px-2 py-1 rounded-sm border whitespace-nowrap",
                              "border-accent text-accent hover:bg-accent hover:text-accent-foreground",
                              "focus:outline-none focus-visible:ring-1 focus-visible:ring-accent",
                            )}
                            data-ocid={`login.demo_credentials.use_button.${idx}`}
                          >
                            USE
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ));
              })()}

              <p className="px-4 py-2.5 text-xs font-mono text-muted-foreground opacity-40 border-t border-border">
                DEMO ACCESS ONLY — NOT FOR OPERATIONAL USE
              </p>
            </div>
          )}
        </div>

        {/* Bottom system info */}
        <div className="mt-4 text-center space-y-1">
          <p className="text-xs font-mono text-muted-foreground opacity-40">
            SARVATRA–SARVADHA SANADH v2.4.1
          </p>
          <p className="text-xs font-mono text-muted-foreground opacity-30">
            {"SECURE CHANNEL // AES-256 // ENCRYPTED"}
          </p>
        </div>
      </div>
    </div>
  );
}
