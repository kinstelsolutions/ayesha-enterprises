export function PageFooter({ pageNumber }: { pageNumber: number }) {
  return (
    <footer className="mt-auto pt-4 border-t text-xs text-muted-foreground flex justify-between">
      <span>Ayesha Enterprises</span>
      <span>Page {pageNumber}</span>
    </footer>
  );
}
