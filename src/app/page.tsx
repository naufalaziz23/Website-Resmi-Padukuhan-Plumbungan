import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { PotentialSection } from "@/components/sections/PotentialSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <StatsSection />
      <ProfileSection />
      <PotentialSection />
      <CtaBannerSection />
    </PageLayout>
  );
}
