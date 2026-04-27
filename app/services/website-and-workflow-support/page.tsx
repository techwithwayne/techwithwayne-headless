import { HeroSection } from "@/components/services/website-workflow/HeroSection";
import { OpeningSection } from "@/components/services/website-workflow/OpeningSection";
import { SupportCards } from "@/components/services/website-workflow/SupportCards";
import { ProcessSection } from "@/components/services/website-workflow/ProcessSection";
import { FitSection } from "@/components/services/website-workflow/FitSection";
import { PageShell } from "@/components/ui/PageShell";
import { websiteWorkflowContent } from "@/data/services/website-workflow";
import { getPageByUri } from "@/lib/wordpress";

export default async function WebsiteAndWorkflowSupportPage() {
  const page = await getPageByUri("/services/website-and-workflow-support/");

  const wp = page?.websiteAndWorkflowSupport;

  const headline =
    wp?.heroHeadline || websiteWorkflowContent.hero.fallbackHeadline;

  const primaryCtaText =
    wp?.heroPrimaryCtaText ||
    websiteWorkflowContent.hero.primaryCtaText;

  const primaryCtaUrl =
    wp?.heroPrimaryCtaUrl ||
    websiteWorkflowContent.hero.primaryCtaUrl;

  return (
    <PageShell>
      <HeroSection
        eyebrow={websiteWorkflowContent.hero.eyebrow}
        headline={headline}
        subheadline={websiteWorkflowContent.hero.subheadline}
        primaryCtaText={primaryCtaText}
        primaryCtaUrl={primaryCtaUrl}
        secondaryCtaText={websiteWorkflowContent.hero.secondaryCtaText}
        secondaryCtaUrl={websiteWorkflowContent.hero.secondaryCtaUrl}
      />

      <OpeningSection {...websiteWorkflowContent.opening} />
      <SupportCards {...websiteWorkflowContent.support} />
      <ProcessSection {...websiteWorkflowContent.process} />
      <FitSection {...websiteWorkflowContent.fit} />
    </PageShell>
  );
}
