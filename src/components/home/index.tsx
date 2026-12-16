import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Cog,
  Crosshair,
  Factory,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  button,
  CatalogCard,
  CTASection,
  InquiryLink,
  SectionTitle,
  wrap,
} from "../common";
import { images } from "../../config/images";
import { capabilities, industries, machinery, products, workflow } from "../../data/catalog";
import { site } from "../../config/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground lg:flex lg:min-h-[calc(100svh-145px)] lg:flex-col">
      <style>{`@media (prefers-reduced-motion:no-preference){.pgi-rise{animation:pgi-rise .9s cubic-bezier(.2,.7,.2,1) both}.pgi-rise-2{animation-delay:.12s}.pgi-rise-3{animation-delay:.24s}@keyframes pgi-rise{from{opacity:0;transform:translateY(16px)}}}`}</style>

      <img
        src={images["hero"]}
        width="1792"
        height="1008"
        fetchPriority="high"
        alt="Illustrative precision gear manufacturing workshop"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-secondary/95 via-secondary/75 to-secondary/20 sm:via-secondary/65" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-secondary to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-primary" />

      <div className={`${wrap} pt-28 pb-12 sm:pt-32 sm:pb-14 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:pt-36 lg:pb-16`}>
        <p className="pgi-rise flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-medium tracking-[0.14em] text-secondary-foreground/80 uppercase sm:text-[11px] sm:tracking-[0.18em]">
          <span className="h-px w-6 shrink-0 bg-primary sm:w-9" />
          <span>Precision Gear Makers</span>
          <span className="text-primary">·</span>
          <span>Faridabad, India</span>
        </p>

        <h1 className="pgi-rise pgi-rise-2 mt-5 max-w-4xl font-display text-[clamp(2.5rem,10.5vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.045em] sm:mt-6 sm:text-6xl lg:text-[76px] xl:text-[84px]">
          Gears cut right,
          <br />
          <span className="text-primary">the first time.</span>
        </h1>

        <p className="pgi-rise pgi-rise-3 mt-4 max-w-md text-[13px] leading-6 text-secondary-foreground/75 sm:mt-5 sm:text-sm sm:leading-6">
          Spiral Bevel Cutting, Precision Gear Cutting, CNC Turning, VMC Components &amp; Hard and
          Ground Teeth — machined to your drawing in N.I.T. Faridabad.
        </p>

        <div className="pgi-rise pgi-rise-3 mt-6 grid max-w-[360px] grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:max-w-none sm:gap-3">
          <Link
            to="/capabilities"
            className={`${button} min-h-11 min-w-0 justify-center gap-1.5 rounded-md px-3 text-[11px] leading-tight sm:px-5 sm:text-[13px]`}
          >
            <span className="whitespace-nowrap">Explore Capabilities</span>
            <ArrowUpRight size={14} className="shrink-0" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-md border border-secondary-foreground/30 px-3 text-[11px] leading-tight font-semibold text-secondary-foreground transition-colors hover:border-primary hover:bg-secondary-foreground/5 sm:px-5 sm:text-[13px]"
          >
            <span className="whitespace-nowrap">Send a Drawing</span>
            <ArrowUpRight size={14} className="shrink-0" />
          </Link>
        </div>
      </div>

      <svg aria-hidden="true" className="relative -mb-px block h-4 w-full">
        <defs>
          <pattern id="pgi-teeth" width="24" height="16" patternUnits="userSpaceOnUse">
            <path d="M0 16 L5 3 L19 3 L24 16 Z" className="fill-background" />
            <path d="M0 16 L5 3 L19 3 L24 16" className="fill-none stroke-primary" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pgi-teeth)" />
      </svg>
    </section>
  );
}

export function Highlights() {
  const rows = [
    {
      number: "01",
      icon: Cog,
      title: "Precision Gear",
      subtitle: "Manufacturing",
      detail: "Engineered for accuracy",
    },
    {
      number: "02",
      icon: Crosshair,
      title: "Custom Components",
      subtitle: "Manufacturing",
      detail: "Built to your specifications",
    },
    {
      number: "03",
      icon: Factory,
      title: "Industrial",
      subtitle: "Machinery",
      detail: "In-house production capability",
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: "Quality-Focused",
      subtitle: "Production",
      detail: "Attention to every detail",
    },
  ] as const;

  return (
    <section className="border-b border-border bg-background">
      <div className={wrap}>
        <div className="grid grid-cols-4 divide-x divide-border">
          {rows.map(({ number, icon: Icon, title, subtitle, detail }) => (
            <div
              key={number}
              className="flex min-w-0 flex-col items-start gap-2.5 px-2.5 py-5 first:pl-0 last:pr-0 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-7"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-primary/25 text-primary sm:size-11">
                <Icon strokeWidth={1.5} className="size-[15px] sm:size-[20px]" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[11px] leading-tight font-semibold tracking-tight text-foreground sm:text-[15px]">
                  {title}
                  <span className="block font-medium text-primary">{subtitle}</span>
                </h3>
                <p className="mt-1 hidden text-xs leading-5 text-muted-foreground sm:block">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const viewAllClass = "group inline-flex shrink-0 items-center gap-3 self-start text-xs font-semibold md:self-auto";
const viewAllArrow =
  "grid size-7 place-items-center rounded-full border border-primary/40 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground";
const cardRow = "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
const telHref = (n: string) => `tel:${n.replace(/\s+/g, "")}`;

export function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <section
      id="about-pgi"
      className={`${wrap} grid items-center gap-8 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-16`}
    >
      <div className="relative">
        <span className="absolute -top-2 -left-2 z-10 size-12 border-t border-l border-primary" />
        <div className="relative overflow-hidden rounded-xl shadow-lg ring-1 ring-border sm:shadow-xl">
          <img
            src={images["factory"]}
            alt="Illustrative manufacturing workshop, not PGI’s actual factory"
            width="700"
            height="650"
            loading="lazy"
            className="aspect-[16/9] w-full object-cover sm:aspect-[1.5] lg:aspect-[1.05]"
          />
          <div className="absolute top-3 right-3 z-10 rounded-lg border-t-2 border-primary bg-background px-3.5 py-2.5 text-center shadow-lg sm:top-4 sm:right-4 sm:px-4 sm:py-3">
            <p className="font-display text-2xl leading-none font-extrabold tracking-tight text-primary sm:text-4xl">
              {site.experienceYears}
            </p>
            <p className="mt-1 text-[9px] leading-tight font-semibold text-foreground sm:text-[11px]">
              Years of
              <br />
              experience
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-secondary/90 via-secondary/50 to-transparent p-4 pt-16 text-secondary-foreground sm:p-5 sm:pt-20">
            <p className="font-display text-sm font-semibold tracking-tight sm:text-base">
              Engineering begins on the shop floor.
            </p>
            <p className="mt-1 text-[10px] text-secondary-foreground/60">
              Illustrative workshop photograph
            </p>
          </div>
        </div>
      </div>

      <div>
        <SectionTitle
          eyebrow="About PGI"
          title="BUILT FOR REPEAT ACCURACY."
        />
        <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
          For {site.experienceYears} years, Pardeep Gear Industries has manufactured gears and
          machined components from Industrial Area, N.I.T. Faridabad — built around your drawing,
          sample, and delivery schedule.
        </p>
        <p className="mt-3 max-w-xl border-l-2 border-primary/60 pl-4 text-sm leading-6 text-foreground/80">
          Led directly by {site.contacts.join(" and ")}, you deal straight with the people running
          the machines: CNC turning, VMC components, precision gear cutting, spiral bevel cutting,
          and hard &amp; ground teeth.
        </p>
        {full && (
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            Every job starts with a drawing or sample check before cutting begins — so tolerances,
            material, and inspection expectations are clear upfront.
          </p>
        )}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-2.5">
          {site.specialties.slice(0, 4).map((t) => (
            <p
              key={t}
              className="rounded-lg border border-border border-l-2 border-l-primary bg-card px-3 py-2.5 text-xs leading-tight font-semibold shadow-xs"
            >
              {t}
            </p>
          ))}
        </div>
        <Link
          to={full ? "/capabilities" : "/about"}
          className="group mt-5 inline-flex items-center gap-3 text-xs font-semibold"
        >
          <span className="border-b border-primary pb-1.5">
            {full ? "Discover Our Capabilities" : "Discover Pardeep Gear Industries"}
          </span>
          <span className="grid size-7 place-items-center rounded-full border border-primary/40 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>

      {full && (
        <div className="lg:col-span-2">
          <div className="mb-4 border-t border-border pt-7 sm:mb-5">
            <p className="text-[11px] font-medium text-primary">Meet the team</p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight sm:text-2xl">
              The people behind every part.
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {site.people.map((p, i) => (
              <div
                key={p.name}
                className={`flex items-start gap-3.5 rounded-xl border border-border bg-card p-4 shadow-xs ${i === 0 ? "border-t-2 border-t-primary" : ""}`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                  {initials(p.name)}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base leading-tight font-bold tracking-tight">
                    {p.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-primary">{p.role}</p>
                  <div className="mt-2.5 flex flex-col gap-1">
                    {p.phones.map((n) => (
                      <a
                        key={n}
                        href={telHref(n)}
                        className="inline-flex items-center gap-2 text-xs font-medium tabular-nums text-foreground/80 transition-colors hover:text-primary"
                      >
                        <Phone size={12} className="shrink-0 text-primary" />
                        {n}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export function MachinerySection() {
  const featured = [machinery[3], machinery[2], machinery[4], machinery[0]].filter((x) => !!x);
  return (
    <section className="bg-muted py-12 lg:py-16">
      <div className={wrap}>
        <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end lg:mb-9">
          <SectionTitle
            eyebrow="In-house shop floor"
            title="SEVEN MACHINES. ZERO HAND-OFF DELAYS."
            text="Hobbing, grinding, milling, slotting, tapping and drilling under one roof in N.I.T. Faridabad."
          />
          <Link to="/machinery" className={viewAllClass}>
            <span className="border-b border-primary pb-1.5">View All 7 Machines</span>
            <span className={viewAllArrow}>
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
        <div className={cardRow}>
          {featured.map((item) => (
            <CatalogCard key={item.slug} item={item} type="machine" />
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProductsSection() {
  return (
    <section className={`${wrap} py-12 lg:py-16`}>
      <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end lg:mb-9">
        <SectionTitle
          eyebrow="Products we manufacture"
          title="GEARS & PARTS MADE TO YOUR DRAWING."
          text="From spur, helical and spiral bevel gears to splines, sprockets and custom machined parts."
        />
        <Link to="/products" className={viewAllClass}>
          <span className="border-b border-primary pb-1.5">Browse All 15 Products</span>
          <span className={viewAllArrow}>
            <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>
      <div className={cardRow}>
        {products.slice(0, 4).map((item) => (
          <CatalogCard key={item.slug} item={item} type="product" />
        ))}
      </div>
    </section>
  );
}
export function WaveContrastBand() {
  const buyerPoints = [
    [
      "01",
      "One-Roof Machining",
      "Gear cutting, spiral bevel, CNC turning, VMC & hard-ground finishing without outsourcing delays.",
    ],
    [
      "02",
      "Direct Owner Access",
      `Talk straight to ${site.owner.name} (${site.owner.role}) or ${site.marketing.name} (${site.marketing.role}) — clear commitments, no middlemen.`,
    ],
    [
      "03",
      "Sample to Repeat Batch",
      "Send a drawing or worn sample for urgent replacements or scheduled repeat orders.",
    ],
    [
      "04",
      "Checked & GST-Billed",
      `Inspected against agreed specs before dispatch · GSTIN ${site.gstin}.`,
    ],
  ] as const;
  return (
    <section className="relative overflow-hidden bg-background">
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-10 w-full text-primary sm:h-16"
      >
        <path
          fill="currentColor"
          d="M0,48 C280,0 560,72 900,32 C1140,4 1320,24 1440,48 L1440,72 L0,72 Z"
        />
      </svg>
      <div className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className={wrap}>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-primary-foreground/85">
                <span className="h-0.5 w-7 bg-primary-foreground/80" />
                Why buyers work with PGI
              </div>
              <h2 className="font-display text-4xl leading-[0.98] font-extrabold tracking-[-0.02em] uppercase sm:text-5xl lg:text-6xl">
                Send a drawing or sample. Get parts ready to fit.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary-foreground px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
              >
                Share Your Drawing
                <ArrowUpRight size={16} />
              </Link>
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                <Phone size={15} />
                {site.phone}
              </a>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
            {buyerPoints.map(([num, title, desc]) => (
              <div
                key={num}
                className="rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 p-4 backdrop-blur-xs sm:p-5"
              >
                <span className="font-mono text-xs font-semibold text-primary-foreground/75">
                  {num}
                </span>
                <h3 className="mt-2 font-display text-lg leading-tight font-bold uppercase sm:text-xl">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-primary-foreground/85 sm:leading-6">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-muted">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-10 w-full text-primary sm:h-16"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,24 C1160,72 860,4 520,42 C280,68 120,48 0,20 Z"
          />
        </svg>
      </div>
    </section>
  );
}
export function CapabilitiesSection() {
  return (
    <section className="bg-muted py-10 text-foreground lg:py-16">
      <div className={`${wrap} grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            eyebrow="Engineering capabilities"
            title="FROM YOUR DRAWING. TO YOUR COMPONENT."
            text="A connected range of machining operations brings your industrial requirements to life."
          />
          <Link
            to="/capabilities"
            className={`${button.replace("inline-flex", "")} mt-6 hidden lg:inline-flex`}
          >
            Explore Our Capabilities
            <ArrowUpRight size={16} />
          </Link>
          <img
            src={images["gear-grinder"]}
            alt="Illustrative gear grinding operation"
            width="600"
            height="400"
            loading="lazy"
            className="mt-7 hidden aspect-[1.7] w-full rounded-lg object-cover lg:block"
          />
        </div>
        <div>
          <div className="grid border-t border-border sm:grid-cols-2">
            {capabilities.slice(0, 6).map(([name, desc], i) => (
              <Link
                to="/capabilities"
                key={name}
                className={`group border-b border-border py-4 transition-colors hover:border-primary/50 sm:py-5 ${i % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
                    {name}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  />
                </div>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{desc}</p>
              </Link>
            ))}
          </div>
          <Link to="/capabilities" className={`${button} mt-6 lg:hidden`}>
            Explore Our Capabilities
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function IndustriesSection() {
  return (
    <section className={`${wrap} py-16 lg:py-24`}>
      <SectionTitle
        eyebrow="Industries & applications"
        title="PRECISION THAT GOES FURTHER."
        text="Our components have potential applications across a wide range of industrial and mechanical systems."
      />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
        {industries.map((name, i) => (
          <Link
            to="/industries"
            key={name}
            className="group relative isolate overflow-hidden rounded-lg"
          >
            <img
              src={images[`industry-${i}`]}
              alt={`${name} — illustrative photography`}
              width="600"
              height="400"
              loading="lazy"
              className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-[1.6]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-secondary/85 via-secondary/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3.5 text-secondary-foreground sm:p-5">
              <h3 className="font-display text-sm leading-snug font-semibold sm:text-lg">{name}</h3>
              <ArrowUpRight size={16} className="shrink-0 text-primary sm:size-5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function WorkflowSection() {
  return (
    <section className="bg-background py-10 lg:py-16">
      <div className={wrap}>
        <SectionTitle eyebrow="How an order runs" title="DRAWING TO DISPATCH IN 5 STEPS." />
        <div className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] md:mt-9 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          {workflow.map(([name, desc], i) => (
            <div
              key={name}
              className="relative w-[68%] shrink-0 snap-start rounded-lg border border-border bg-card p-4 sm:w-[44%] md:w-auto md:rounded-none md:border-0 md:border-t md:border-border md:bg-transparent md:p-0 md:pt-6"
            >
              <span className="absolute -top-[5px] left-0 hidden size-2.5 rounded-full bg-primary md:block" />
              <span className="font-display text-2xl font-bold text-primary">0{i + 1}</span>
              <h3 className="mt-2 font-display text-sm font-semibold">{name}</h3>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function QualitySection() {
  return (
    <section className="bg-muted">
      <div
        className={`${wrap} grid items-center gap-7 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16`}
      >
        <div>
          <SectionTitle
            eyebrow="Quality & workmanship"
            title="PRECISION IS NOT AN OPTION. IT’S OUR STANDARD."
            text="Attention to detail is part of the process. We focus on dimensional accuracy, consistent workmanship and inspection against agreed customer specifications."
          />
          <div className="mt-5 border-t border-border">
            {[
              "Your specifications guide our work.",
              "Consistency through appropriate processes.",
              "Inspection before delivery.",
            ].map((t) => (
              <p
                key={t}
                className="flex items-center gap-3 border-b border-border py-3 text-sm font-medium"
              >
                <ShieldCheck size={16} className="shrink-0 text-primary" />
                {t}
              </p>
            ))}
          </div>
          <InquiryLink requirement="quality and inspection requirements">
            Discuss Your Requirement
          </InquiryLink>
        </div>
        <div className="relative">
          <span className="absolute -right-2 -bottom-2 z-10 size-12 border-r border-b border-primary" />
          <img
            src={images["quality"]}
            alt="Illustrative component inspection"
            width="600"
            height="500"
            loading="lazy"
            className="aspect-[1.6] w-full rounded-lg object-cover lg:aspect-[1.2]"
          />
        </div>
      </div>
    </section>
  );
}
export function GalleryPreview() {
  return (
    <section className="bg-muted py-16 sm:py-20">
      <div className={wrap}>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="A closer look" title="WHERE ENGINEERING TAKES SHAPE." />
          <Link to="/gallery" className="inline-flex items-center gap-4 text-xs font-semibold">
            Explore Factory Gallery
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {["factory", "gear-hobbing", "helical-gears", "gear-grinder"].map((key) => (
            <Link to="/gallery" key={key} className="overflow-hidden rounded-lg">
              <img
                src={images[key]}
                alt="Illustrative manufacturing gallery preview"
                width="500"
                height="400"
                loading="lazy"
                className="aspect-[1.3] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          ))}
        </div>
        <p className="mt-4 text-[10px] text-muted-foreground">
          Illustrative images. Actual PGI factory photography will be added when available.
        </p>
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <AboutSection />
      <MachinerySection />
      <ProductsSection />
      <WaveContrastBand />
      <CapabilitiesSection />
      {/* <IndustriesSection /> */}
      <WorkflowSection />
      <QualitySection />
      {/* <GalleryPreview /> */}
      {/* <CTASection /> */}
    </>
  );
}