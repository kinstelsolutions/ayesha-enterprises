import { A4Page } from "./page-layout";
import { Logo } from "./logo";

export function CoverPage() {
  return (
    <A4Page className="justify-center items-center text-center">
      <div className="flex-grow flex flex-col justify-center items-center space-y-8">
        <Logo />
        <h1 className="text-6xl font-headline font-bold text-primary">Ayesha Enterprises</h1>
        <p className="text-2xl text-muted-foreground">Company Profile</p>
      </div>
    </A4Page>
  );
}
