import { AboutSection } from "@/components/home/AboutSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { CtaSection } from "@/components/home/CtaSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FeedbackSection } from "@/components/home/FeedbackSection";
import { Header } from "@/components/home/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { StudentsSection } from "@/components/home/StudentsSection";
import { TrustedCompaniesSection } from "@/components/home/TrustedCompaniesSection";

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-10">
        <Header />
        <HeroSection />
        <CoursesSection />
        <AboutSection />
        <CtaSection />
        <StudentsSection />
        <FeedbackSection />
        <FaqSection />
        <TrustedCompaniesSection />
        <SiteFooter />
      </div>
    </main>
  );
}
