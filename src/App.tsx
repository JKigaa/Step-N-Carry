import { useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useHashRouter } from "@/hooks/use-router";
import { HomePage } from "@/pages/home";
import { AboutPage } from "@/pages/about";
import { CoursesPage } from "@/pages/courses";
import { CourseDetailPage } from "@/pages/course-detail";
import { PricingPage } from "@/pages/pricing";
import { TestimonialsPage } from "@/pages/testimonials";
import { ContactPage } from "@/pages/contact";
import { FaqPage } from "@/pages/faq";
import { PrivacyPage } from "@/pages/privacy";
import { TermsPage } from "@/pages/terms";
import { SignInPage } from "@/pages/signin";
import { SignUpPage } from "@/pages/signup";
import { ForgotPasswordPage } from "@/pages/forgot-password";
import { DashboardPlaceholderPage } from "@/pages/dashboard-placeholder";

const TITLES: Record<string, string> = {
  "/": "SkillBridge - Connecting Skills to Opportunities",
  "/about": "About Us - SkillBridge",
  "/courses": "Courses - SkillBridge",
  "/pricing": "Pricing and Enrolment - SkillBridge",
  "/testimonials": "Testimonials - SkillBridge",
  "/contact": "Contact Us - SkillBridge",
  "/faq": "FAQ - SkillBridge",
  "/privacy": "Privacy Policy - SkillBridge",
  "/terms": "Terms and Conditions - SkillBridge",
  "/signin": "Log In - SkillBridge",
  "/signup": "Create Account - SkillBridge",
  "/forgot-password": "Reset Password - SkillBridge",
};

export default function App() {
  const router = useHashRouter();
  const { path, segments, navigate } = router;
  const top = segments[0] ?? "";

  useEffect(() => {
    document.title = TITLES[path] ?? "SkillBridge - Connecting Skills to Opportunities";
  }, [path]);

  function renderPage() {
    if (top === "") return <HomePage navigate={navigate} />;
    if (top === "about") return <AboutPage navigate={navigate} />;
    if (top === "courses" && segments[1]) return <CourseDetailPage navigate={navigate} slug={segments[1]} />;
    if (top === "courses") return <CoursesPage navigate={navigate} params={router.params} />;
    if (top === "pricing") return <PricingPage navigate={navigate} />;
    if (top === "testimonials") return <TestimonialsPage navigate={navigate} />;
    if (top === "contact") return <ContactPage navigate={navigate} />;
    if (top === "faq") return <FaqPage navigate={navigate} />;
    if (top === "privacy") return <PrivacyPage navigate={navigate} />;
    if (top === "terms") return <TermsPage navigate={navigate} />;
    if (top === "signin") return <SignInPage navigate={navigate} />;
    if (top === "signup") return <SignUpPage navigate={navigate} />;
    if (top === "forgot-password") return <ForgotPasswordPage navigate={navigate} />;
    if (top === "dashboard") return <DashboardPlaceholderPage navigate={navigate} />;
    return <HomePage navigate={navigate} />;
  }

  const hideChrome = ["signin", "signup", "forgot-password"].includes(top);

  return (
    <div className="flex min-h-screen flex-col">
      {!hideChrome && <Navbar navigate={navigate} path={path} />}
      <main className="flex-1">{renderPage()}</main>
      {!hideChrome && <Footer navigate={navigate} />}
    </div>
  );
}
