import { PageButton } from "@/components/ui/PageButton";
import { PageSection } from "@/components/ui/PageSection";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FitSectionProps = {
  eyebrow: string;
  heading: string;
  body: string;
  ctaText: string;
  ctaUrl: string;
};

export function FitSection({
  eyebrow,
  heading,
  body,
  ctaText,
  ctaUrl,
}: FitSectionProps) {
  return (
    <PageSection className="py-24">
      <div className="mx-auto max-w-4xl text-center">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>

        <SectionHeading size="large">{heading}</SectionHeading>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#4c4238]">
          {body}
        </p>

        <div className="mt-10">
          <PageButton href={ctaUrl} variant="orange">
            {ctaText}
          </PageButton>
        </div>
      </div>
    </PageSection>
  );
}
