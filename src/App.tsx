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
import { OpportunitiesPage } from "@/pages/opportunities";
import { VerifyCertificatePage } from "@/pages/verify";
import { StudentDashboardPage } from "@/pages/student/dashboard";
import { MyCoursesPage } from "@/pages/student/my-courses";
import { AssessmentsPage } from "@/pages/student/assessments";
import { ResultsPage } from "@/pages/student/results";
import { CertificatesPage } from "@/pages/student/certificates";
import { PaymentsPage } from "@/pages/student/payments";
import { LearnPage } from "@/pages/student/learn";
import { QuizPage } from "@/pages/student/quiz";
import { TrainerDashboardPage } from "@/pages/trainer/dashboard";
import { TrainerStudentsPage } from "@/pages/trainer/students";
import { TrainerGradingPage } from "@/pages/trainer/grading";
import { TrainerCourseContentPage } from "@/pages/trainer/course-content";
import { AdminDashboardPage } from "@/pages/admin/dashboard";
import { AdminStudentsPage } from "@/pages/admin/students";
import { AdminTrainersPage } from "@/pages/admin/trainers";
import { AdminCoursesPage } from "@/pages/admin/courses";
import { AdminEnrolmentsPage } from "@/pages/admin/enrolments";
import { AdminAssessmentsPage } from "@/pages/admin/assessments";
import { AdminPaymentsPage } from "@/pages/admin/payments";
import { AdminCertificatesPage } from "@/pages/admin/certificates";
import { AdminOpportunitiesPage } from "@/pages/admin/opportunities";
import { AdminSettingsPage } from "@/pages/admin/settings";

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
  "/opportunities": "Opportunities - SkillBridge",
  "/verify": "Verify a Certificate - SkillBridge",
  "/dashboard": "Dashboard - SkillBridge",
  "/trainer": "Trainer Studio - SkillBridge",
  "/admin": "Administration - SkillBridge",
};

export default function App() {
  const router = useHashRouter();
  const { path, segments, params, navigate } = router;
  const top = segments[0] ?? "";

  useEffect(() => {
    document.title = TITLES[path] ?? "SkillBridge - Connecting Skills to Opportunities";
  }, [path]);

  function renderPage() {
    if (top === "") return <HomePage navigate={navigate} />;
    if (top === "about") return <AboutPage navigate={navigate} />;
    if (top === "courses" && segments[1]) return <CourseDetailPage navigate={navigate} slug={segments[1]} />;
    if (top === "courses") return <CoursesPage navigate={navigate} params={params} />;
    if (top === "pricing") return <PricingPage navigate={navigate} />;
    if (top === "testimonials") return <TestimonialsPage navigate={navigate} />;
    if (top === "contact") return <ContactPage navigate={navigate} />;
    if (top === "faq") return <FaqPage navigate={navigate} />;
    if (top === "privacy") return <PrivacyPage navigate={navigate} />;
    if (top === "terms") return <TermsPage navigate={navigate} />;
    if (top === "signin") return <SignInPage navigate={navigate} />;
    if (top === "signup") return <SignUpPage navigate={navigate} />;
    if (top === "forgot-password") return <ForgotPasswordPage navigate={navigate} />;
    if (top === "opportunities") return <OpportunitiesPage navigate={navigate} params={new URLSearchParams(params)} />;
    if (top === "verify") return <VerifyCertificatePage navigate={navigate} params={new URLSearchParams(params)} />;

    if (top === "learn" && segments[1]) return <LearnPage navigate={navigate} slug={segments[1]} />;
    if (top === "quiz" && segments[1]) return <QuizPage navigate={navigate} assessmentId={segments[1]} />;

    if (top === "dashboard") {
      const sub = segments[1] ?? "";
      if (sub === "courses") return <MyCoursesPage navigate={navigate} path={path} />;
      if (sub === "assessments") return <AssessmentsPage navigate={navigate} path={path} />;
      if (sub === "results") return <ResultsPage navigate={navigate} path={path} />;
      if (sub === "certificates") return <CertificatesPage navigate={navigate} path={path} />;
      if (sub === "payments") return <PaymentsPage navigate={navigate} path={path} />;
      return <StudentDashboardPage navigate={navigate} path={path} />;
    }

    if (top === "trainer") {
      const sub = segments[1] ?? "";
      if (sub === "courses" && segments[2]) return <TrainerCourseContentPage navigate={navigate} path={path} courseId={segments[2]} />;
      if (sub === "students") return <TrainerStudentsPage navigate={navigate} path={path} />;
      if (sub === "grading") return <TrainerGradingPage navigate={navigate} path={path} />;
      return <TrainerDashboardPage navigate={navigate} path={path} />;
    }

    if (top === "admin") {
      const sub = segments[1] ?? "";
      if (sub === "students") return <AdminStudentsPage navigate={navigate} path={path} />;
      if (sub === "trainers") return <AdminTrainersPage navigate={navigate} path={path} />;
      if (sub === "courses") return <AdminCoursesPage navigate={navigate} path={path} />;
      if (sub === "enrolments") return <AdminEnrolmentsPage navigate={navigate} path={path} />;
      if (sub === "assessments") return <AdminAssessmentsPage navigate={navigate} path={path} />;
      if (sub === "payments") return <AdminPaymentsPage navigate={navigate} path={path} />;
      if (sub === "certificates") return <AdminCertificatesPage navigate={navigate} path={path} />;
      if (sub === "opportunities") return <AdminOpportunitiesPage navigate={navigate} path={path} />;
      if (sub === "announcements" || sub === "settings") return <AdminSettingsPage navigate={navigate} path={path} />;
      return <AdminDashboardPage navigate={navigate} path={path} />;
    }

    return <HomePage navigate={navigate} />;
  }

  const hideChrome = ["signin", "signup", "forgot-password"].includes(top);
  const isPortal = ["dashboard", "trainer", "admin"].includes(top);

  return (
    <div className="flex min-h-screen flex-col">
      {!hideChrome && !isPortal && <Navbar navigate={navigate} path={path} />}
      <main className="flex-1">{renderPage()}</main>
      {!hideChrome && !isPortal && <Footer navigate={navigate} />}
    </div>
  );
}