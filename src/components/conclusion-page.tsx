import { A4Page } from "./page-layout";
import { PageSection } from "./page-section";

export function ConclusionPage() {
  return (
    <A4Page pageNumber={6}>
      <PageSection title="Conclusion">
        <p>
          Ayesha Enterprises is more than just a construction company; we are partners in building a better future. Our dedication to our core values, combined with our technical expertise and client-focused approach, makes us the ideal choice for your next project.
        </p>
        <p>
          We look forward to the opportunity to collaborate with you and demonstrate why Ayesha Enterprises is a name synonymous with trust, quality, and excellence.
        </p>
        <div className="pt-12 space-y-1">
          <h3 className="font-semibold text-primary font-headline">Contact Us</h3>
          <p className="text-muted-foreground">123 Construction Ave, Builder City, 12345</p>
          <p className="text-muted-foreground">contact@ayeshaent.com</p>
          <p className="text-muted-foreground">(123) 456-7890</p>
        </div>
      </PageSection>
    </A4Page>
  );
}
