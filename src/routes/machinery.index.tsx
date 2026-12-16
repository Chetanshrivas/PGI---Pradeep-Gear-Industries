import { createFileRoute } from "@tanstack/react-router";
import { CatalogCard, CTASection, PageHero, wrap } from "../components/common";
import { machinery } from "../data/catalog";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/machinery/")({
  head: () =>
    pageHead(
      "Machinery",
      "Explore the seven manufacturing machines at PGI, from gear hobbing and grinding to milling, tapping and drilling.",
    ),
  component: Machinery,
});
function TeethEdge() {
  return (
    <svg aria-hidden="true" className="relative -mt-4 -mb-px block h-4 w-full">
      <defs>
        <pattern id="pgi-teeth-page" width="24" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 16 L5 3 L19 3 L24 16 Z" className="fill-background" />
          <path d="M0 16 L5 3 L19 3 L24 16" className="fill-none stroke-primary" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pgi-teeth-page)" />
    </svg>
  );
}
function Machinery() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing infrastructure"
        title="EQUIPPED FOR PRECISION."
        text="Seven machines. A connected range of operations. Discover the equipment that supports our gear and industrial component manufacturing."
      />
      <TeethEdge />
      <section className={`${wrap} py-8 sm:py-12 lg:py-14`}>
        <p className="mb-4 text-[11px] leading-5 text-muted-foreground sm:mb-6 sm:text-xs sm:leading-6">
          Photographs illustrate each machine type and do not depict PGI’s actual equipment.
          Technical specifications available on request.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {machinery.map((item, i) => (
            <CatalogCard
              key={item.slug}
              item={item}
              type="machine"
              className={
                machinery.length % 2 === 1 && i === machinery.length - 1
                  ? "col-span-2 lg:col-span-1"
                  : ""
              }
            />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}