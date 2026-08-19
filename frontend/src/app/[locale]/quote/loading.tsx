import { Section } from "@/components/ui/Section";

export default function QuoteLoading() {
  return (
    <Section variant="muted">
      <div className="mx-auto max-w-[800px]">
        <div className="h-10 w-64 bg-neutral-200 rounded animate-pulse" />
        <div className="mt-3 h-6 w-full max-w-xl bg-neutral-100 rounded" />
        <div className="mt-10 h-12 w-full bg-neutral-100 rounded" />
        <div className="mt-6 space-y-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-14 bg-neutral-50 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    </Section>
  );
}
