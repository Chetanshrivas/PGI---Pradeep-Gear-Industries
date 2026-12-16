import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "../components/common";
import { machinery } from "../data/catalog";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/machinery/$slug")({
  loader: ({ params }) => {
    const item = machinery.find((p) => p.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Machinery",
      loaderData?.description ?? "Explore PGI manufacturing machinery.",
    ),
  component: Detail,
});
function Detail() {
  const item = Route.useLoaderData();
  return <DetailPage item={item} type="machine" />;
}
