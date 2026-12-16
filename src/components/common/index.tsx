import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site, whatsappUrl } from "../../config/site";
import { images } from "../../config/images";
import type { CatalogItem } from "../../data/catalog";
export const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12";
export const button =
  "inline-flex min-h-11 items-center justify-center gap-2.5 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <div
      className={`mb-3 flex items-center gap-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase sm:mb-5 sm:gap-3 sm:text-[11px] sm:tracking-[0.18em] ${onDark ? "text-secondary-foreground/95" : "text-primary"}`}
    >
      <span className="h-0.5 w-5 bg-primary sm:w-7" />
      {children}
    </div>
  );
}
export function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-3xl font-display text-[26px] leading-[1.08] font-bold tracking-[-0.03em] sm:text-4xl lg:text-[46px]">
        {title}
      </h2>
      {text && (
        <p className="mt-3 max-w-xl text-[13px] leading-6 text-muted-foreground sm:mt-5 sm:text-sm sm:leading-7">
          {text}
        </p>
      )}
    </div>
  );
}
export function InquiryLink({
  requirement,
  children = "Enquire Now",
  whatsapp = false,
}: {
  requirement: string;
  children?: ReactNode;
  whatsapp?: boolean;
}) {
  const url = whatsappUrl(requirement);
  return whatsapp && url ? (
    <a href={url} target="_blank" rel="noreferrer" className={button}>
      <MessageCircle size={16} />
      {children}
    </a>
  ) : (
    <Link to="/contact" search={{ requirement }} className={button}>
      {children}
      <ArrowUpRight size={16} />
    </Link>
  );
}
export function PageHero({
  eyebrow,
  title,
  text,
  image = "hero",
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-secondary pt-36 pb-14 text-secondary-foreground sm:pt-44 sm:pb-20">
      <img
        src={images[image]}
        alt="Illustrative industrial engineering photography"
        width="1792"
        height="1008"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-secondary/85 via-secondary/58 to-secondary/18" />
      <div className={wrap}>
        <Eyebrow onDark>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl font-display text-3xl leading-[1.06] font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-secondary-foreground/80">{text}</p>
        <p className="mt-7 text-[9px] tracking-wider text-secondary-foreground/60">
          ILLUSTRATIVE INDUSTRIAL PHOTOGRAPHY
        </p>
      </div>
    </section>
  );
}
export function CatalogCard({
  item,
  type,
  className = "",
}: {
  item: CatalogItem;
  type: "product" | "machine";
  className?: string;
}) {
  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg ${className}`}
    >
      <Link
        to={type === "product" ? "/products/$slug" : "/machinery/$slug"}
        params={{ slug: item.slug }}
        className="relative block overflow-hidden"
      >
        <img
          src={images[item.image]}
          alt={item.name + " — illustrative image"}
          width="600"
          height="500"
          loading="lazy"
          className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-secondary/40 to-transparent" />
        <span className="absolute top-2.5 left-2.5 hidden max-w-[calc(100%-1.25rem)] truncate sm:block rounded-full bg-background/95 px-2.5 py-1 text-[9px] font-semibold text-primary shadow-xs sm:text-[10px]">
          {item.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="font-display text-xs leading-snug font-bold tracking-tight sm:text-base lg:text-lg">
          {item.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-[10px] leading-4 text-muted-foreground sm:mt-1.5 sm:line-clamp-3 sm:text-xs sm:leading-5">
          {item.description}
        </p>
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border pt-2.5 sm:mt-4 sm:pt-3">
          <Link
            to={type === "product" ? "/products/$slug" : "/machinery/$slug"}
            params={{ slug: item.slug }}
            className="inline-flex items-center gap-1 text-[10px] font-semibold transition-colors hover:text-primary sm:gap-1.5 sm:text-xs"
          >
            Details <ArrowUpRight size={14} />
          </Link>
          {type === "product" && (
            <Link
              to="/contact"
              search={{ requirement: item.name }}
              className="rounded-md border border-primary/40 px-2 py-0.5 text-[10px] font-semibold text-primary sm:px-2.5 sm:py-1 transition-colors hover:bg-primary hover:text-primary-foreground sm:text-xs"
            >
              Enquire
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
export function CTASection() {
  return (
    <section className={`${wrap} py-8 sm:py-10`}>
      <div className="relative isolate overflow-hidden rounded-xl bg-secondary text-secondary-foreground">
        <span className="pointer-events-none absolute -top-24 -right-16 -z-10 size-64 rounded-full bg-primary/20 blur-3xl" />
        <span className="absolute inset-x-0 top-0 h-0.5 bg-primary" />
        <div className="flex flex-col items-start justify-between gap-5 p-5 sm:p-8 md:flex-row md:items-center md:gap-10">
          <div className="min-w-0">
            <p className="mb-3 flex items-center gap-2.5 text-xs font-medium text-secondary-foreground/70">
              <span className="h-px w-6 bg-primary" />
              Ready to manufacture
            </p>
            <h2 className="font-display text-xl leading-tight font-bold tracking-tight sm:text-3xl">
              Have a drawing or sample ready?
            </h2>
            <p className="mt-2 max-w-md text-xs leading-6 text-secondary-foreground/65 sm:text-sm">
              Share your part specifications with N.I.T. Faridabad’s shop floor for a direct
              response.
            </p>
          </div>
          <div className="grid w-full grid-cols-[1fr_auto] gap-2.5 md:flex md:w-auto md:shrink-0 [&>a]:px-4 [&>a]:text-[13px] sm:[&>a]:text-sm md:[&>a]:px-5">
            <InquiryLink requirement="a new manufacturing project">
              Send Your Requirement
            </InquiryLink>
            <a
              href={`tel:${site.phone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-secondary-foreground/25 font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <Phone size={15} className="text-primary" />
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function DetailPage({ item, type }: { item: CatalogItem; type: "product" | "machine" }) {
  return (
    <>
      <PageHero
        eyebrow={type === "machine" ? "Our manufacturing infrastructure" : item.category}
        title={item.name}
        text={item.description}
        image={item.image}
      />
      <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-2`}>
        <img
          src={images[item.image]}
          alt={item.name + " — illustrative photograph"}
          width="700"
          height="600"
          loading="lazy"
          className="aspect-6/5 w-full object-cover"
        />
        <div>
          <Eyebrow>Engineered for your application</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Purpose. Process. Precision.</h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            {item.description} PGI assesses your drawings and requirements to establish the
            appropriate manufacturing approach.
          </p>
          <h3 className="font-display mt-8 font-semibold">Common applications</h3>
          <ul className="mt-4 space-y-3">
            {item.applications.map((a) => (
              <li key={a} className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check size={16} className="text-primary" />
                {a}
              </li>
            ))}
          </ul>
          <h3 className="font-display mt-8 font-semibold">
            {type === "machine" ? "Operations performed" : "Manufacturing approach"}
          </h3>
          <ul className="mt-4 space-y-3">
            {item.operations.map((a) => (
              <li key={a} className="flex items-center gap-3 text-sm text-muted-foreground">
                <ArrowRight size={15} className="text-primary" />
                {a}
              </li>
            ))}
          </ul>
          <div className="my-8 border-y border-border py-5">
            <p className="text-xs font-semibold uppercase tracking-widest">
              Technical specifications
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Technical specifications available on request.
            </p>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              Materials, dimensions and manufacturing requirements are confirmed against your
              drawings. Images are illustrative, not actual PGI equipment or products.
            </p>
          </div>
          {type === "product" ? (
            <InquiryLink requirement={item.name} whatsapp>
              Discuss {item.name}
            </InquiryLink>
          ) : (
            <Link to="/products" search={{ q: "", category: "All Products" }} className={button}>
              See the parts we make <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </section>
      <CTASection />
    </>
  );
}