import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, wrap } from "../components/common";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Terms for using the PGI manufacturing website and product information.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageHero
        eyebrow="Website information"
        title="TERMS & CONDITIONS"
        text="Information to help you use this website and discuss a manufacturing requirement."
      />
      <article className={`${wrap} max-w-4xl space-y-8 py-20`}>
        <p className="border-l-2 border-primary bg-muted p-5 text-sm leading-7">
          Draft website terms — subject to PGI’s review and approval before publication.
        </p>
        {[
          [
            "Website information",
            "This website provides general information about Pardeep Gear Industries and its manufacturing offerings. It is not a binding quotation, specification or promise of availability.",
          ],
          [
            "Product and machinery specifications",
            "All dimensions, materials, tolerances, machine capacities and application suitability must be confirmed directly with PGI. Product descriptions describe general applications, not guaranteed performance for a particular use.",
          ],
          [
            "Illustrative photographs",
            "Current website photographs are illustrative and do not show PGI’s actual equipment, products or premises. Actual photographs will be added when supplied and verified.",
          ],
          [
            "Inquiries and orders",
            "Preparing a website inquiry does not place an order. Quotations, manufacturing requirements, pricing, payment, delivery and inspection arrangements must be separately agreed with PGI.",
          ],
          [
            "External services",
            "Links to email, WhatsApp and other services are subject to their respective terms. PGI does not control the operation or availability of those services.",
          ],
          [
            "Responsible use",
            "Use the website lawfully. Do not attempt to disrupt it or misuse its content. Contact PGI to clarify any information before relying on it for a manufacturing decision.",
          ],
        ].map(([title, text]) => (
          <section key={title}>
            <h2 className="font-display text-xl font-semibold">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
          </section>
        ))}
        <Link to="/contact" className="inline-block text-sm text-primary">
          Discuss your requirement →
        </Link>
      </article>
    </>
  );
}
