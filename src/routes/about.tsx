import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "../components/home";
import { CTASection, PageHero, wrap } from "../components/common";
import { machinery, products } from "../data/catalog";
import { pageHead, site } from "../config/site";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Discover Pardeep Gear Industries, a gear and industrial-component manufacturer based in Faridabad, Haryana.",
    ),
  component: About,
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
function About() {
  const stats = [
    [site.experienceYears, "Years of experience"],
    [`${machinery.length}`, "In-house machines"],
    [`${products.length}`, "Products made"],
  ] as const;
  return (
    <>
      <PageHero
        eyebrow="Pardeep Gear Industries"
        title="ENGINEERING IS OUR FOUNDATION."
        text="30+ years of purposeful manufacturing. Thoughtful workmanship. Components made around your requirements."
      />
      <TeethEdge />

      <section className="border-b border-border bg-background">
        <div className={wrap}>
          <dl className="grid grid-cols-3 divide-x divide-border">
            {stats.map(([value, label]) => (
              <div key={label} className="px-3 py-5 first:pl-0 last:pr-0 sm:px-8 sm:py-7">
                <dd className="font-display text-2xl leading-none font-extrabold tracking-tight text-primary sm:text-4xl">
                  {value}
                </dd>
                <dt className="mt-1.5 text-[10px] leading-tight text-muted-foreground sm:text-xs">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AboutSection full />
      <CTASection />
    </>
  );
}