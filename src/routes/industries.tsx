import { createFileRoute } from "@tanstack/react-router";
import { CTASection, InquiryLink, PageHero, wrap } from "../components/common";
import { industries } from "../data/catalog";
import { images } from "../config/images";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/industries")({
  head: () =>
    pageHead(
      "Industries We Serve",
      "Explore potential applications for PGI components in automotive, industrial machinery, transmission and agricultural equipment.",
    ),
  component: Industries,
});
const descriptions = [
  "Gears and components for drivetrain, motion transfer and mechanical assemblies.",
  "Custom parts and transmission components for industrial equipment and machine systems.",
  "Gears, splines, sprockets and pulleys for transmitting mechanical motion.",
  "Gear and transmission components with applications in agricultural machinery.",
  "Manufactured components for engineering projects and mechanical assemblies.",
  "Machined parts for a broad range of industrial equipment and applications.",
];
function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries & applications"
        title="COMPONENTS WITHOUT BOUNDARIES."
        text="Precision manufacturing with potential applications across diverse industrial sectors. We assess each requirement on its own merits."
      />
      <section className={`${wrap} grid grid-cols-2 gap-3 py-12 sm:gap-6 sm:py-20 lg:grid-cols-3`}>
        {industries.map((name, i) => (
          <article
            key={name}
            className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
          >
            <img
              src={images[`industry-${i}`]}
              alt={`${name} — illustrative photography`}
              width="500"
              height="400"
              loading="lazy"
              className="aspect-[1.4] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-3.5 sm:p-6">
              <h2 className="font-display text-sm leading-snug font-bold sm:text-xl">{name}</h2>
              <p className="mt-2 mb-4 flex-1 text-[11px] leading-5 text-muted-foreground sm:mt-3 sm:mb-6 sm:text-sm sm:leading-7">
                {descriptions[i]}
              </p>
              <InquiryLink requirement={`${name} components`}>Discuss</InquiryLink>
            </div>
          </article>
        ))}
      </section>
      <div className={`${wrap} pb-16 text-xs leading-6 text-muted-foreground`}>
        These are potential application sectors, not claims of verified customers, contracts or
        industry approvals.
      </div>
      <CTASection />
    </>
  );
}
