import { SectionHeading } from "./page-components";

const areas = [
  {
    title: "People",
    description: "BPO and workforce service areas listed in the project brief.",
  },
  {
    title: "Technology",
    description: "Software and automation categories listed in the project brief.",
  },
  {
    title: "Operations",
    description: "Business setup and operational development categories in the brief.",
  },
];

export function WhySkyBridgeBand() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-[var(--marketing-section-space)]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why SkyBridge · draft"
          title="People, technology, and operations in one conversation"
          description="This reflects the approved positioning direction in the brief; specific capabilities and comparative claims still require client verification."
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {areas.map((area) => (
            <li
              key={area.title}
              className="rounded-2xl border border-(--marketing-border) bg-(--marketing-surface) p-6"
            >
              <h3 className="text-lg font-semibold text-(--marketing-brand-navy)">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-(--marketing-text-body)">
                {area.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
