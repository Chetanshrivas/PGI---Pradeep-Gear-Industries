import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CTASection, PageHero, wrap } from "../components/common";
import { capabilities } from "../data/catalog";
import { images } from "../config/images";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/capabilities")({
  head: () =>
    pageHead(
      "Manufacturing Capabilities",
      "Gear cutting, hobbing, grinding, milling, drilling, tapping, slotting and custom-component manufacturing at PGI.",
    ),
  component: Capabilities,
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
function Capabilities() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="YOUR REQUIREMENT. OUR CAPABILITY."
        text="A versatile range of machining processes, connected by a focus on the component you need."
      />
      <TeethEdge />
      <section className={`${wrap} grid grid-cols-2 gap-3 py-10 sm:gap-5 sm:py-14 lg:grid-cols-3 lg:gap-6 lg:py-16`}>
        {capabilities.map(([name, desc, image], i) => (
          <article
            key={name}
            className={`group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg ${capabilities.length % 2 === 1 && i === capabilities.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
          >
            <div className="relative overflow-hidden">
              <img
                src={images[image!]}
                alt={`${name} — illustrative image`}
                width="500"
                height="350"
                loading="lazy"
                className="aspect-[1.5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-secondary/40 to-transparent" />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-background/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary shadow-xs">
                0{i + 1}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3 sm:p-5">
              <h2 className="font-display text-xs leading-snug font-bold tracking-tight sm:text-lg">
                {name}
              </h2>
              <p className="mt-1 mb-3 flex-1 text-[10px] leading-4 text-muted-foreground sm:mt-2 sm:mb-4 sm:text-sm sm:leading-6">
                {desc}
              </p>
              <div className="border-t border-border pt-2.5 sm:pt-3">
                <Link
                  to="/contact"
                  search={{ requirement: name! }}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline sm:gap-1.5 sm:text-xs"
                >
                  Discuss
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <CTASection />
    </>
  );
}