import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { PageFooter } from "./page-footer";

export function A4Page({ children, className, pageNumber }: { children: ReactNode; className?: string; pageNumber?: number }) {
  return (
    <section
      className={cn(
        "w-[210mm] h-[297mm] bg-card shadow-lg my-8 mx-auto p-[20mm] box-border",
        "print:shadow-none print:my-0 print:mx-0",
        "break-after-page",
        "flex flex-col",
        className
      )}
    >
      <div className="flex-grow h-0">{children}</div>
      {pageNumber && <PageFooter pageNumber={pageNumber} />}
    </section>
  );
}
