import { Section } from "@/components/ui/Section";

export default function ServicesLoading() {
  return (
    <Section variant="default">
      <div>
        <div className="h-10 w-48 bg-neutral-200 rounded animate-pulse" />
        <div className="mt-4 h-5 w-full max-w-2xl bg-neutral-100 rounded" />
        <div className="mt-2 h-5 w-3/4 max-w-xl bg-neutral-100 rounded" />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="border border-neutral-200 rounded-lg p-6 animate-pulse"
            >
              <div className="w-12 h-12 rounded-lg bg-neutral-100 mb-4" />
              <div className="h-6 w-2/3 bg-neutral-200 rounded mb-2" />
              <div className="h-4 w-full bg-neutral-100 rounded" />
              <div className="mt-2 h-4 w-5/6 bg-neutral-100 rounded" />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
