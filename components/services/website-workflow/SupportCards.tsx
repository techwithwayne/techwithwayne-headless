import { InfoCard } from "@/components/ui/InfoCard";
import { PageSection } from "@/components/ui/PageSection";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";

type SupportCard = {
  title: string;
  body: string;
};

type SupportCardsProps = {
  eyebrow: string;
  heading: string;
  cards: SupportCard[];
};

export function SupportCards({ eyebrow, heading, cards }: SupportCardsProps) {
  return (
    <PageSection>
      <SectionContainer>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <SectionHeading>{heading}</SectionHeading>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((item) => (
            <InfoCard key={item.title} title={item.title} body={item.body} />
          ))}
        </div>
      </SectionContainer>
    </PageSection>
  );
}
