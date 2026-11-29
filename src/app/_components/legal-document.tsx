import { Fragment, type ReactNode } from "react";
import type { LegalDocument } from "@/features/site-content/legal";
import { ContentSection, PageHero } from "./page-components";

const linkPattern = /(info@skybridge-bpo\.com|\+63 992 970 6092)/g;
const linkClass =
  "font-semibold text-(--marketing-brand-royal) underline underline-offset-2 hover:text-(--marketing-brand-royal-hover)";

function withLinks(text: string): ReactNode {
  return text.split(linkPattern).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    const href = part.includes("@") ? `mailto:${part}` : `tel:${part.replace(/\s/g, "")}`;
    return (
      <a key={index} href={href} className={linkClass}>
        {part}
      </a>
    );
  });
}

function Lead({ lead, text }: { lead?: string; text: string }) {
  return (
    <>
      {lead && <strong className="font-semibold text-(--marketing-brand-navy)">{lead} </strong>}
      {withLinks(text)}
    </>
  );
}

export function LegalDocumentPage({ document }: { document: LegalDocument }) {
  const topLevel = document.sections.filter((section) => !/^\d+\.\d+/.test(section.title));

  return (
    <>
      <PageHero eyebrow="Legal" title={document.title} description={document.description} />
      <ContentSection>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          <nav aria-label={`${document.title} sections`} className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">On this page</p>
            <ul className="mt-4 space-y-2 border-l border-(--marketing-border) text-sm">
              {topLevel.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-slate-600 hover:border-blue-200 hover:text-(--marketing-brand-navy) focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <article className="max-w-[68ch] text-base leading-7 text-(--marketing-text-body)">
            <dl className="grid gap-x-6 gap-y-2 rounded-2xl border border-(--marketing-border) bg-(--marketing-surface) p-5 text-sm sm:grid-cols-[auto_1fr]">
              <dt className="font-semibold text-(--marketing-brand-navy)">Effective Date</dt>
              <dd>{document.effectiveDate}</dd>
              {document.details.map((detail) => (
                <Fragment key={detail.label}>
                  <dt className="font-semibold text-(--marketing-brand-navy)">{detail.label}</dt>
                  <dd className="break-words">{withLinks(detail.value)}</dd>
                </Fragment>
              ))}
            </dl>
            {document.sections.map((section) => {
              const subsection = /^\d+\.\d+/.test(section.title);
              const Heading = subsection ? "h3" : "h2";
              return (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
                  <Heading
                    id={`${section.id}-title`}
                    className={
                      subsection
                        ? "mt-7 text-lg font-semibold text-(--marketing-brand-navy)"
                        : "mt-10 font-heading text-2xl font-semibold tracking-[-0.02em] text-(--marketing-brand-navy)"
                    }
                  >
                    {section.title}
                  </Heading>
                  {section.blocks.map((block, index) =>
                    block.type === "p" ? (
                      <p key={index} className="mt-4">
                        <Lead lead={block.lead} text={block.text} />
                      </p>
                    ) : (
                      <ul key={index} className="mt-4 list-disc space-y-2 pl-6 marker:text-(--marketing-brand-gold)">
                        {block.items.map((item) => (
                          <li key={item.text}>
                            <Lead lead={item.lead} text={item.text} />
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </section>
              );
            })}
          </article>
        </div>
      </ContentSection>
    </>
  );
}
