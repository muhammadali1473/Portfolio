import {
  CloudBackdrop,
  PortfolioNav,
  PortfolioHero,
  ClientStrip,
  ServiceList,
  ContactCTA,
  MiniFooter,
} from "@/components/portfolio/parts";
import { SelectedWork } from "@/components/portfolio/SelectedWork";
import { SocialAutomationSection } from "@/components/portfolio/SocialAutomationSection";
import { ExperienceClients } from "@/components/portfolio/ExperienceClients";

/**
 * One-page homepage in the "signature" design (taken from the LinkedIn banner):
 * stone ground → script-signature hero → services → selected work →
 * automation → experience (charcoal band) → contact. The page owns its own
 * chrome; the experience band bleeds to the viewport edges, everything else
 * sits in a centred column.
 */
export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <CloudBackdrop />
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
        <PortfolioNav />
        <PortfolioHero />
        <ClientStrip />
        <ServiceList />
        <SelectedWork />
        <SocialAutomationSection />
      </div>
      <ExperienceClients />
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
        <ContactCTA />
        <MiniFooter />
      </div>
    </div>
  );
}
