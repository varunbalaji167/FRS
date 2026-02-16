import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroSection } from "@/components/landing/hero-section";
import { CurrentOpenings } from "@/components/landing/current-openings";
import { WhyJoin } from "@/components/landing/why-join";
import { RecruitmentTimeline } from "@/components/landing/recruitment-timeline";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <CurrentOpenings />
        <WhyJoin />
        <RecruitmentTimeline />
      </main>
      <SiteFooter />
    </div>
  );
}
