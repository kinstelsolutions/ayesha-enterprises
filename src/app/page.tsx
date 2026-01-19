import { CoverPage } from '@/components/cover-page';
import { IntroductionPage } from '@/components/introduction-page';
import { VisionMissionPage } from '@/components/vision-mission-page';
import { ServicesPage } from '@/components/services-page';
import { OrgStructurePage } from '@/components/org-structure-page';
import { StrengthPage } from '@/components/strength-page';
import { ConclusionPage } from '@/components/conclusion-page';
import { PrintButton } from '@/components/print-button';
import { FileText } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background">
      <header className="bg-card print:hidden p-4 shadow-sm flex justify-between items-center sticky top-0 z-10 border-b">
        <div className="flex items-center gap-3">
          <FileText className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold text-primary font-headline">
            Ayesha Enterprises Profile
          </h1>
        </div>
        <PrintButton />
      </header>
      <main className="mx-auto">
        <CoverPage />
        <IntroductionPage />
        <VisionMissionPage />
        <ServicesPage />
        <OrgStructurePage />
        <StrengthPage />
        <ConclusionPage />
      </main>
    </div>
  );
}
