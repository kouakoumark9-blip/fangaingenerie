import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Maintenance } from "@/components/Maintenance";
import { Services } from "@/components/Services";
import { Sectors } from "@/components/Sectors";
import { Gsm } from "@/components/Gsm";
import { PageShell } from "@/components/PageShell";
import { QuoteBand } from "@/components/QuoteBand";

export default function HomePage() {
  return (
    <PageShell jsonLd>
      <Hero />
      <About teaser />
      <Services />
      <Gsm />
      <Maintenance teaser />
      <Sectors />
      <QuoteBand />
    </PageShell>
  );
}
