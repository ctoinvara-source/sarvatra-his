import { UserRole } from "@/backend";
import { createActor } from "@/backend";
import type { UserInfo } from "@/backend";
import { hashPassword, roleDashboardPath } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: UserInfo | null;
  sessionId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (username: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
  setSession: (user: UserInfo, sessionId: string) => void;
  clearSession: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export type AuthStore = AuthState & AuthActions;

// Separate actor store — actor is not serializable, so we keep it outside persist
let _actorInstance: ReturnType<typeof createActor> | null = null;

export function setActorInstance(actor: ReturnType<typeof createActor>) {
  _actorInstance = actor;
}

export function getActorInstance() {
  return _actorInstance;
}

const DEFAULT_ADMIN_USER: UserInfo = {
  id: "admin",
  displayName: "Admin",
  role: UserRole.Admin,
  createdAt: BigInt(0),
  isActive: true,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: DEFAULT_ADMIN_USER,
      sessionId: null,
      isAuthenticated: true,
      isLoading: false,
      error: null,

      login: async (username: string, password: string) => {
        const actor = _actorInstance;
        if (!actor) {
          set({ error: "System not ready. Please try again." });
          return null;
        }
        set({ isLoading: true, error: null });
        try {
          const passwordHash = await hashPassword(password);
          const result = await actor.login(username, passwordHash);

          if (result.__kind__ === "Ok") {
            const session = result.Ok;
            const userInfo = await actor.validateSession(session.id);
            if (userInfo) {
              set({
                user: userInfo,
                sessionId: session.id,
                isAuthenticated: true,
                isLoading: false,
                error: null,
              });
              return roleDashboardPath(userInfo.role, userInfo.department);
            }
          } else if (result.__kind__ === "InvalidCredentials") {
            set({ error: "Invalid username or password.", isLoading: false });
          } else if (result.__kind__ === "UserInactive") {
            set({
              error: "Account is inactive. Contact administrator.",
              isLoading: false,
            });
          }
        } catch {
          set({
            error: "Connection failed. Check system status.",
            isLoading: false,
          });
        }
        return null;
      },

      logout: async () => {
        const { sessionId } = get();
        const actor = _actorInstance;
        if (actor && sessionId) {
          try {
            await actor.logout(sessionId);
          } catch {
            // Silently ignore logout errors
          }
        }
        set({
          user: null,
          sessionId: null,
          isAuthenticated: false,
          error: null,
        });
      },

      setSession: (user: UserInfo, sessionId: string) => {
        set({ user, sessionId, isAuthenticated: true, isLoading: false });
      },

      clearSession: () => {
        set({
          user: null,
          sessionId: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      setLoading: (loading: boolean) => set({ isLoading: loading }),
      setError: (error: string | null) => set({ error }),
    }),
    {
      name: "sarvatra-auth",
      partialize: (state) => ({
        user: state.user,
        sessionId: state.sessionId,
        isAuthenticated: state.isAuthenticated,
      }),
      // Always ensure admin is set even if localStorage was cleared
      onRehydrateStorage: () => (state) => {
        if (state && !state.isAuthenticated) {
          state.user = DEFAULT_ADMIN_USER;
          state.isAuthenticated = true;
        }
      },
    },
  ),
);

// Component to inject actor into auth store (render in App root)
export function AuthActorBridge() {
  const { actor } = useActor(createActor);
  if (actor) {
    setActorInstance(actor);
  }
  return null;
}
