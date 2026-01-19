import { A4Page } from "./page-layout";
import { PageSection } from "./page-section";
import { Award, Users, Wrench, Lightbulb } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const strengths = [
  { name: "Experienced Team", icon: Users, description: "A dedicated team of professionals with extensive industry experience." },
  { name: "Quality Commitment", icon: Award, description: "An uncompromising commitment to delivering the highest quality in every project." },
  { name: "Modern Equipment", icon: Wrench, description: "A fleet of modern machinery and equipment to ensure efficiency and precision." },
  { name: "Innovative Solutions", icon: Lightbulb, description: "A focus on adopting innovative techniques and sustainable practices." },
];

export function StrengthPage() {
  return (
    <A4Page pageNumber={5}>
      <PageSection title="Our Strength">
         <div className="grid grid-cols-1 gap-y-10 pt-4">
          {strengths.map((strength) => (
            <StrengthItem key={strength.name} name={strength.name} Icon={strength.icon} description={strength.description} />
          ))}
        </div>
      </PageSection>
    </A4Page>
  );
}

function StrengthItem({ name, Icon, description }: { name: string; Icon: LucideIcon; description: string }) {
  return (
    <div className="flex items-start space-x-4">
       <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-accent" />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-primary font-headline">{name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  );
}
