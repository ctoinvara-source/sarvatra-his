import { UserRole } from "@/backend";
import { AppLayout } from "@/components/layout/app-layout";
import LoginPage from "@/pages/login";
import { AuthActorBridge, useAuthStore } from "@/stores/auth";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Suspense, lazy } from "react";

// Lazy-loaded dashboard pages
const MasterDashboard = lazy(() => import("@/pages/master-dashboard"));
const MissionDirectorDashboard = lazy(() => import("@/pages/mission-director"));
const NavigationDashboard = lazy(() => import("@/pages/navigation"));
const SystemsDashboard = lazy(() => import("@/pages/systems"));
const PowerDashboard = lazy(() => import("@/pages/power"));
const RoboticsDashboard = lazy(() => import("@/pages/robotics"));
const CommunicationsDashboard = lazy(() => import("@/pages/communications"));
const AISoftwareDashboard = lazy(() => import("@/pages/ai-software"));
const AdminPortal = lazy(() => import("@/pages/admin"));

// Mission module pages
const StartScreen = lazy(() => import("@/pages/start-screen"));
const LoadingScreen = lazy(() => import("@/pages/loading-screen"));
const TrajectorySimScreen = lazy(() => import("@/pages/trajectory-sim"));
const RoverControlScreen = lazy(() => import("@/pages/rover-control"));
const JarvisPanel = lazy(() => import("@/pages/jarvis-panel"));

function PageLoader() {
  return (
    <div
      className="flex h-full items-center justify-center"
      data-ocid="page.loading_state"
    >
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-xs font-mono text-muted-foreground tracking-widest">
          LOADING MODULE...
        </p>
      </div>
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

// Auth guard component — no longer blocks access; always renders children
function ProtectedLayout({ requiredRoles }: { requiredRoles?: UserRole[] }) {
  const user = useAuthStore((s) => s.user);

  if (requiredRoles && user && !requiredRoles.includes(user.role)) {
    return (
      <AppLayout>
        <div
          className="flex h-full items-center justify-center"
          data-ocid="auth.error_state"
        >
          <div className="text-center">
            <p className="text-xs font-mono text-red-400 tracking-widest">
              ACCESS DENIED
            </p>
            <p className="text-xs font-mono text-muted-foreground mt-2">
              Insufficient clearance level for this module.
            </p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => {
    return (
      <>
        <AuthActorBridge />
        <Outlet />
      </>
    );
  },
});

// Public routes
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// Index redirect — go to start screen
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/start" });
  },
  component: () => null,
});

// Start screen route (full-page, no AppLayout)
const startRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/start",
  component: () => (
    <SuspenseWrapper>
      <StartScreen />
    </SuspenseWrapper>
  ),
});

// Loading screen route (full-page, no AppLayout)
const loadingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/loading",
  component: () => (
    <SuspenseWrapper>
      <LoadingScreen />
    </SuspenseWrapper>
  ),
});

// Protected dashboard layout route
const dashboardLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedLayout
      requiredRoles={[
        UserRole.Admin,
        UserRole.MissionDirector,
        UserRole.Engineer,
        UserRole.Viewer,
      ]}
    />
  ),
});

const masterRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/master",
  component: () => (
    <SuspenseWrapper>
      <MasterDashboard />
    </SuspenseWrapper>
  ),
});

const missionDirectorRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/mission-director",
  component: () => (
    <SuspenseWrapper>
      <MissionDirectorDashboard />
    </SuspenseWrapper>
  ),
});

const navigationRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/navigation",
  component: () => (
    <SuspenseWrapper>
      <NavigationDashboard />
    </SuspenseWrapper>
  ),
});

const systemsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/systems",
  component: () => (
    <SuspenseWrapper>
      <SystemsDashboard />
    </SuspenseWrapper>
  ),
});

const powerRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/power",
  component: () => (
    <SuspenseWrapper>
      <PowerDashboard />
    </SuspenseWrapper>
  ),
});

const roboticsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/robotics",
  component: () => (
    <SuspenseWrapper>
      <RoboticsDashboard />
    </SuspenseWrapper>
  ),
});

const communicationsRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/communications",
  component: () => (
    <SuspenseWrapper>
      <CommunicationsDashboard />
    </SuspenseWrapper>
  ),
});

const aiSoftwareRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/ai-software",
  component: () => (
    <SuspenseWrapper>
      <AISoftwareDashboard />
    </SuspenseWrapper>
  ),
});

// Mission module routes (inside dashboard layout — accessible at /dashboard/trajectory, etc.)
// Also register under /mission/* as aliases via separate mission layout
const trajectoryRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/trajectory",
  component: () => (
    <SuspenseWrapper>
      <TrajectorySimScreen />
    </SuspenseWrapper>
  ),
});

const roverControlRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/rover",
  component: () => (
    <SuspenseWrapper>
      <RoverControlScreen />
    </SuspenseWrapper>
  ),
});

const jarvisRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/jarvis",
  component: () => (
    <SuspenseWrapper>
      <JarvisPanel />
    </SuspenseWrapper>
  ),
});

// /mission/* routes — redirect to /dashboard/* equivalents
const missionLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mission",
  component: () => <Outlet />,
});

const missionTrajectoryRoute = createRoute({
  getParentRoute: () => missionLayoutRoute,
  path: "/trajectory",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/trajectory" });
  },
  component: () => null,
});

const missionRoverRoute = createRoute({
  getParentRoute: () => missionLayoutRoute,
  path: "/rover",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/rover" });
  },
  component: () => null,
});

const missionJarvisRoute = createRoute({
  getParentRoute: () => missionLayoutRoute,
  path: "/jarvis",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/jarvis" });
  },
  component: () => null,
});

// Admin route group
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => <ProtectedLayout requiredRoles={[UserRole.Admin]} />,
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: () => (
    <SuspenseWrapper>
      <AdminPortal />
    </SuspenseWrapper>
  ),
});

// Dashboard index redirect — always go to master
const dashboardIndexRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/master" });
  },
  component: () => null,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  startRoute,
  loadingRoute,
  dashboardLayoutRoute.addChildren([
    dashboardIndexRoute,
    masterRoute,
    missionDirectorRoute,
    navigationRoute,
    systemsRoute,
    powerRoute,
    roboticsRoute,
    communicationsRoute,
    aiSoftwareRoute,
    trajectoryRoute,
    roverControlRoute,
    jarvisRoute,
  ]),
  missionLayoutRoute.addChildren([
    missionTrajectoryRoute,
    missionRoverRoute,
    missionJarvisRoute,
  ]),
  adminLayoutRoute.addChildren([adminIndexRoute]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
