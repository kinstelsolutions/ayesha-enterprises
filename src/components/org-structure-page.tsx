import { A4Page } from "./page-layout";
import { PageSection } from "./page-section";

export function OrgStructurePage() {
  return (
    <A4Page pageNumber={4}>
      <PageSection title="Organizational Structure">
        <p>
          Ayesha Enterprises operates under a streamlined and efficient organizational structure designed to maximize productivity and ensure clear lines of communication. Our structure is flat, promoting collaboration and quick decision-making.
        </p>
        <ul className="list-disc list-inside space-y-2 pt-2">
          <li><strong>Executive Leadership:</strong> Sets the strategic direction and oversees all operations.</li>
          <li><strong>Project Management Division:</strong> Responsible for planning, execution, and delivery of all projects.</li>
          <li><strong>Engineering &amp; Design Department:</strong> Provides technical expertise and innovative solutions.</li>
          <li><strong>Procurement &amp; Supply Chain:</strong> Manages the sourcing and delivery of materials.</li>
          <li><strong>Finance &amp; Administration:</strong> Handles financial planning, budgeting, and administrative support.</li>
          <li><strong>Safety &amp; Quality Assurance:</strong> Ensures compliance with the highest safety and quality standards.</li>
        </ul>
      </PageSection>
    </A4Page>
  );
}
