import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { CatalogCard, CTASection, PageHero, wrap } from "../components/common";
import { filterProducts } from "../data/catalog";
import { pageHead } from "../config/site";
const PAGE_SIZE = 6;
export const Route = createFileRoute("/products/")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { q?: string; category?: string; page?: number } => {
    const rawPage = Number(s["page"]);
    return {
      q: typeof s["q"] === "string" ? s["q"] : "",
      category: typeof s["category"] === "string" ? s["category"] : "All Products",
      page: Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1,
    };
  },
  head: () =>
    pageHead(
      "Products",
      "Browse PGI gears, transmission components and precision-machined industrial parts.",
    ),
  component: Products,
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
function Products() {
  const { q = "", category = "All Products", page = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();
  const cats = ["All Products", "Gear Products", "Transmission Components", "Precision Components"];
  const current = cats.includes(category) ? category : "All Products";
  const items = filterProducts(q, current);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pagedItems = items.slice(start, start + PAGE_SIZE);
  const goToPage = (nextPage: number) => {
    navigate({ search: (prev) => ({ ...prev, page: nextPage }) });
    if (typeof window !== "undefined") window.scrollTo({ top: 320, behavior: "smooth" });
  };
  return (
    <>
      <PageHero
        eyebrow="The product catalogue"
        title="ENGINEERED TO KEEP YOU MOVING."
        text="Explore gears, transmission components and custom-machined parts. Your application sets the direction. Our manufacturing brings it to life."
        image="helical-gears"
      />
      <TeethEdge />
      <section className={`${wrap} py-8 sm:py-12 lg:py-14`}>
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center lg:gap-4">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={current === c}
                onClick={() =>
                  navigate({ search: (prev) => ({ ...prev, category: c, page: 1 }) })
                }
                className={`min-h-9 shrink-0 rounded-md border px-3 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-11 sm:px-4 ${current === c ? "border-primary bg-primary text-primary-foreground shadow-xs" : "border-border bg-card text-foreground hover:border-primary/60 hover:text-primary"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-md border border-border bg-card px-3.5 focus-within:border-primary lg:w-80">
            <Search size={17} className="text-muted-foreground" />
            <input
              aria-label="Search products"
              placeholder="Search products…"
              value={q}
              onChange={(e) =>
                navigate({
                  search: (prev) => ({ ...prev, q: e.target.value, page: 1 }),
                  replace: true,
                })
              }
              className="h-10 w-full bg-transparent text-sm outline-hidden sm:h-11"
            />
            {q && (
              <button
                aria-label="Clear search"
                onClick={() => navigate({ search: (prev) => ({ ...prev, q: "", page: 1 }) })}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
        <p role="status" className="my-4 text-[11px] text-muted-foreground sm:my-5 sm:text-xs">
          Showing {items.length ? `${start + 1}–${Math.min(start + PAGE_SIZE, items.length)}` : 0}{" "}
          of {items.length} products · Product images are illustrative.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {pagedItems.map((item, i) => (
            <CatalogCard
              key={item.slug}
              item={item}
              type="product"
              className={
                pagedItems.length % 2 === 1 && i === pagedItems.length - 1
                  ? "col-span-2 lg:col-span-1"
                  : ""
              }
            />
          ))}
        </div>
        {totalPages > 1 && (
          <nav
            aria-label="Product pages"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft size={15} />
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                aria-current={p === safePage ? "page" : undefined}
                onClick={() => goToPage(p)}
                className={`inline-flex size-10 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${p === safePage ? "border-primary bg-primary text-primary-foreground shadow-xs" : "border-border bg-card text-foreground hover:border-primary hover:text-primary"}`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
            >
              Next
              <ChevronRight size={15} />
            </button>
          </nav>
        )}
        {!items.length && (
          <div className="rounded-lg border border-border bg-card py-16 text-center">
            <h2 className="font-display text-xl font-semibold">No matching products</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Try a different search or category.
            </p>
            <button
              onClick={() => navigate({ search: { q: "", category: "All Products", page: 1 } })}
              className="mt-6 text-sm font-semibold text-primary hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
      <CTASection />
    </>
  );
}