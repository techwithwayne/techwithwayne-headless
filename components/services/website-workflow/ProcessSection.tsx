import { PageSection } from "@/components/ui/PageSection";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepCard } from "@/components/ui/StepCard";

type ProcessStep = {
  step: string;
  title: string;
  body: string;
};

type ProcessSectionProps = {
  eyebrow: string;
  heading: string;
  steps: ProcessStep[];
};

export function ProcessSection({
  eyebrow,
  heading,
  steps,
}: ProcessSectionProps) {
  return (
    <PageSection className="bg-[#171310] text-white">
      <SectionContainer>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <SectionHeading>{heading}</SectionHeading>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <StepCard
              key={item.step}
              step={item.step}
              title={item.title}
              body={item.body}
            />
          ))}
        </div>
      </SectionContainer>
    </PageSection>
  );
}
