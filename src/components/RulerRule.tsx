export function RulerRule({ className = "text-muted/45" }: { className?: string }) {
  return <div aria-hidden="true" className={`ruler h-3.5 w-full ${className}`} />;
}
