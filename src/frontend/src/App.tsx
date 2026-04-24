import { SplashScreen } from "@/components/SplashScreen";
import { Toaster } from "@/components/ui/sonner";
import { useSplash } from "@/hooks/use-splash";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-load pages
const Home = lazy(() => import("@/pages/Home"));
const Explore = lazy(() => import("@/pages/Explore"));
const Create = lazy(() => import("@/pages/Create"));
const ChatList = lazy(() => import("@/pages/ChatList"));
const ChatThread = lazy(() => import("@/pages/ChatThread"));
const Profile = lazy(() => import("@/pages/Profile"));
const Groups = lazy(() => import("@/pages/Groups"));
const Pages = lazy(() => import("@/pages/Pages"));
const Settings = lazy(() => import("@/pages/Settings"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));

function PageFallback() {
  return (
    <div className="flex items-center justify-center min-h-dvh bg-background">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-accent animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function RootComponent() {
  const { visible } = useSplash();
  return (
    <>
      <SplashScreen visible={visible} />
      <Outlet />
      <Toaster
        position="top-center"
        toastOptions={{
          classNames: {
            toast:
              "bg-popover text-foreground border border-border/60 shadow-lg-dark font-body text-sm",
          },
        }}
      />
    </>
  );
}

const rootRoute = createRootRoute({ component: RootComponent });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Home />
    </Suspense>
  ),
});

const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Explore />
    </Suspense>
  ),
});

const createRoute_ = createRoute({
  getParentRoute: () => rootRoute,
  path: "/create",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Create />
    </Suspense>
  ),
});

const chatListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <ChatList />
    </Suspense>
  ),
});

const chatThreadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat/$conversationId",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <ChatThread />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Profile />
    </Suspense>
  ),
});

const profileIdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$userId",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Profile />
    </Suspense>
  ),
});

const groupsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/groups",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Groups />
    </Suspense>
  ),
});

const pagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pages",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Pages />
    </Suspense>
  ),
});

// Legacy /upload redirect
const uploadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/upload",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Create />
    </Suspense>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <Settings />
    </Suspense>
  ),
});

const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/auth",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <AuthPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  exploreRoute,
  createRoute_,
  chatListRoute,
  chatThreadRoute,
  profileRoute,
  profileIdRoute,
  groupsRoute,
  pagesRoute,
  uploadRoute,
  settingsRoute,
  authRoute,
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
