import { DiscoverSection } from "@/components/home/discover-section";
import { Hero } from "@/components/home/hero";
import { ProcessStrip } from "@/components/home/process-strip";
import { SiteFooter } from "@/components/home/site-footer";
import { experienceKinds, experiences } from "@/data/experiences";

export default function Home() {
  return (
    <main className="pb-6">
      <Hero />
      <DiscoverSection experiences={experiences} kinds={experienceKinds} />
      <ProcessStrip />
      <SiteFooter />
    </main>
  );
}
