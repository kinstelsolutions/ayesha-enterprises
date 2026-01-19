import { A4Page } from "./page-layout";
import { PageSection } from "./page-section";

export function VisionMissionPage() {
  return (
    <A4Page pageNumber={2} className="space-y-12 flex flex-col justify-center">
      <PageSection title="Our Vision">
        <p>
          To be the leading construction and supply company, recognized for our unwavering commitment to quality, innovation, and sustainable development. We aspire to build a future where our projects not only meet but exceed the expectations of our clients and contribute positively to the communities we serve.
        </p>
      </PageSection>
      <PageSection title="Our Mission">
        <p>
          Our mission is to deliver exceptional construction services and solutions through a combination of cutting-edge technology, highly skilled professionals, and a client-centric approach. We are dedicated to completing projects on time, within budget, and to the highest standards of safety and quality, fostering long-term relationships built on trust and integrity.
        </p>
      </PageSection>
    </A4Page>
  );
}
