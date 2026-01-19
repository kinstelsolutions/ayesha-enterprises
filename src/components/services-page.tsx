import { A4Page } from "./page-layout";
import { PageSection } from "./page-section";
import { Building, Route, Construction, Zap, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const services = [
  { name: "Road Construction", icon: Route, description: "Pioneering durable and efficient road networks for enhanced connectivity." },
  { name: "Bridge Construction", icon: Construction, description: "Engineering robust and iconic bridges that stand the test of time." },
  { name: "Building Construction", icon: Building, description: "Creating commercial and residential spaces with architectural excellence." },
  { name: "Electrical Works", icon: Zap, description: "Providing safe and reliable electrical installations for all types of projects." },
  { name: "Material Supply", icon: Truck, description: "Supplying high-quality construction materials to ensure project success." },
];

export function ServicesPage() {
  return (
    <A4Page pageNumber={3}>
      <PageSection title="Our Services">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pt-4">
          {services.map((service) => (
            <ServiceItem key={service.name} name={service.name} Icon={service.icon} description={service.description} />
          ))}
        </div>
      </PageSection>
    </A4Page>
  );
}

function ServiceItem({ name, Icon, description }: { name: string; Icon: LucideIcon; description: string }) {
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
