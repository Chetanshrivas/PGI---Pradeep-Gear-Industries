import { createFileRoute, notFound } from "@tanstack/react-router";
import { CatalogCard, DetailPage, SectionTitle, wrap } from "../components/common";
import { products } from "../data/catalog";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const item = products.find((p) => p.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageHead(loaderData?.name ?? "Product", loaderData?.description ?? "Explore PGI products."),
  component: Detail,
});
function Detail() {
  const item = Route.useLoaderData();
  const related = products
    .filter((p) => p.category === item.category && p.slug !== item.slug)
    .slice(0, 3);
  return (
    <>
      <DetailPage item={item} type="product" />
      {related.length > 0 && (
        <section className={`${wrap} py-10 sm:py-14`}>
          <SectionTitle eyebrow="Explore more" title="RELATED PRODUCTS" />
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {related.map((p, i, arr) => (
              <CatalogCard
                key={p.slug}
                item={p}
                type="product"
                className={arr.length % 2 === 1 && i === arr.length - 1 ? "col-span-2 lg:col-span-1" : ""}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}