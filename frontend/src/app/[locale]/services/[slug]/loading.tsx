import { Section } from "@/components/ui/Section";

export default function ServiceDetailLoading() {
  return (
    <Section variant="default">
      <div className="max-w-3xl">
        <div className="h-10 w-64 bg-neutral-200 rounded animate-pulse" />
        <div className="mt-8 space-y-4">
          <div className="h-4 w-full bg-neutral-100 rounded" />
          <div className="h-4 w-full bg-neutral-100 rounded" />
          <div className="h-4 w-4/5 bg-neutral-100 rounded" />
        </div>
      </div>
    </Section>
  );
}
