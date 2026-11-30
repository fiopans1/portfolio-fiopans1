import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import SkipLink from "@/components/ui/skip-link";
import LoadingState from "@/components/ui/loading-state";
import { Toaster } from "@/components/ui/sonner";
import ScrollToTop from "@/components/utils/ScrollToTop";
import { useTheme } from "@/providers/theme-context";
import { ExperienceGateProvider } from "@/providers/experience-gate-provider";
import HomePage from "@/pages/HomePage";
import ProjectsPage from "@/pages/ProjectsPage";

const ResumePage = lazy(() => import("@/pages/ResumePage"));
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));

function App() {
  const { theme } = useTheme();

  return (
    <ExperienceGateProvider>
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <SkipLink />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <ScrollToTop />
          <Suspense
            fallback={<LoadingState label="Loading page…" className="py-32" />}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <SiteFooter />
        <Toaster theme={theme} position="top-right" richColors closeButton />
      </div>
    </ExperienceGateProvider>
  );
}

export default App;
