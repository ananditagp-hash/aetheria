import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";
import { AppLayout } from "./components/layout/AppLayout";
import { Skeleton } from "./components/ui/skeleton";
import { useActorReady, useUserProfile } from "./hooks/useBackend";
import { useAppStore } from "./store/useAppStore";
import { useThemeStore } from "./store/useThemeStore";

// Lazy-loaded pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const LifeWheelPage = lazy(() => import("./pages/LifeWheelPage"));
const LifeAreaDetail = lazy(() => import("./pages/LifeAreaDetail"));
const PillarPage = lazy(() => import("./pages/PillarPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <Skeleton className="h-8 w-48 rounded-xl" />
      <Skeleton className="h-32 w-full rounded-2xl" />
      <Skeleton className="h-32 w-full rounded-2xl" />
    </div>
  );
}

// ─── Root layout with theme init ─────────────────────────────────────────────

function RootLayout() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const html = document.documentElement;
    const darkThemes = ["midnight", "forest", "deep-water", "dusk", "slate"];
    if (darkThemes.includes(theme)) {
      html.classList.add("dark");
      html.style.colorScheme = "dark";
    } else {
      html.classList.remove("dark");
      html.style.colorScheme = "light";
    }
    if (theme !== "midnight") {
      html.setAttribute("data-theme", theme);
    } else {
      html.removeAttribute("data-theme");
    }
  }, [theme]);

  return <Outlet />;
}

// ─── Protected layout ─────────────────────────────────────────────────────────

function ProtectedLayout() {
  const { isAuthenticated, loginStatus } = useInternetIdentity();
  const { actorReady } = useActorReady();

  // Source of truth: backend profile (not stale Zustand)
  const { data: profile, isLoading: profileLoading } = useUserProfile();

  // Sync backend truth into the store so other components stay in sync
  const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);
  useEffect(() => {
    if (profile) {
      setOnboardingComplete(profile.onboardingComplete);
    }
  }, [profile, setOnboardingComplete]);

  // 1. Auth still initializing — show loader
  if (loginStatus === "initializing") {
    return <PageLoader />;
  }

  // 2. Not authenticated — send to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // 3. Authenticated but actor not yet instantiated, or profile still loading
  //    Show loader to avoid routing on stale Zustand state
  if (!actorReady || profileLoading) {
    return <PageLoader />;
  }

  // 4. Profile loaded — route based on backend truth
  if (!profile?.onboardingComplete) {
    return <Navigate to="/onboarding" />;
  }

  return (
    <AppLayout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </AppLayout>
  );
}

// ─── Routes ──────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/dashboard" />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/onboarding",
  component: () => {
    const { isAuthenticated } = useInternetIdentity();
    if (!isAuthenticated) return <Navigate to="/login" />;
    return (
      <Suspense fallback={<PageLoader />}>
        <Onboarding />
      </Suspense>
    );
  },
});

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedLayout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/dashboard",
  component: Dashboard,
});

const wheelRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/wheel",
  component: LifeWheelPage,
});

const areaRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/area/$areaId",
  component: LifeAreaDetail,
});

const pillarRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/pillar/$pillarId",
  component: PillarPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/settings",
  component: SettingsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  onboardingRoute,
  protectedRoute.addChildren([
    dashboardRoute,
    wheelRoute,
    areaRoute,
    pillarRoute,
    settingsRoute,
  ]),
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
