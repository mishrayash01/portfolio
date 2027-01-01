import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router";
import { MotionConfig } from "framer-motion";
import HomePage from "@/react-app/pages/Home";
import ExperiencePage from "@/react-app/pages/Experience";
import ProjectsPage from "@/react-app/pages/Projects";
import ArtifactsPage from "@/react-app/pages/Artifacts";
import ArtifactDetailPage from "@/react-app/pages/ArtifactDetailPage";
import ComplianceShieldCaseStudy from "@/react-app/pages/ComplianceShieldCaseStudy";
import ProjectCaseStudyPage from "@/react-app/pages/ProjectCaseStudyPage";
import ContactPage from "@/react-app/pages/Contact";
import ThankYouPage from "@/react-app/pages/ThankYou";
import PrivacyPage from "@/react-app/pages/Privacy";
import NotFoundPage from "@/react-app/pages/NotFound";
import BottomNav from "@/react-app/components/BottomNav";

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#f4f3ee]">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route
          path="/projects/compliance-shield"
          element={<ComplianceShieldCaseStudy />}
        />
        <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
        <Route path="/artifacts" element={<ArtifactsPage />} />
        <Route path="/artifacts/:slug" element={<ArtifactDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {!isHome && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AppShell />
      </Router>
    </MotionConfig>
  );
}
