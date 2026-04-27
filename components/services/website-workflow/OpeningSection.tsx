import { PageSection } from "@/components/ui/PageSection";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";

type OpeningSectionProps = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
};

export function OpeningSection({
  eyebrow,
  heading,
  paragraphs,
}: OpeningSectionProps) {
  return (
    <PageSection className="border-y border-[#e4d8c8] bg-white">
      <SectionContainer className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <SectionHeading>{heading}</SectionHeading>
        </div>

        <div className="space-y-6 text-lg leading-8 text-[#4c4238]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </SectionContainer>
    </PageSection>
  );
}
