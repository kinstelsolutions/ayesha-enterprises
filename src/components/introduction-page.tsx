import { A4Page } from "./page-layout";
import { PageSection } from "./page-section";

export function IntroductionPage() {
  return (
    <A4Page pageNumber={1}>
      <PageSection title="Introduction">
        <p>
          AYESHA ENTERPRISES is a dynamic and forward-thinking company dedicated to excellence in the construction and supply industry. Established with a vision to redefine standards, we have consistently delivered projects of the highest quality, earning the trust of our clients and partners.
        </p>
        <p>
          Our journey began with a small team of passionate professionals, and today, we have grown into a reputable organization known for its commitment to innovation, sustainability, and customer satisfaction. We specialize in a wide range of services, from road and bridge construction to intricate electrical works, ensuring that every project we undertake is a testament to our expertise.
        </p>
      </PageSection>
    </A4Page>
  );
}
