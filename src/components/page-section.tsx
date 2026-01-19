import type { ReactNode } from "react";
import { Separator } from "@/components/ui/separator";

export function PageSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold font-headline text-primary">{title}</h2>
      <Separator className="bg-accent h-[2px] w-24 border-0" />
      <div className="text-foreground/90 space-y-4 text-base leading-relaxed">
        {children}
      </div>
    </div>
  );
}
