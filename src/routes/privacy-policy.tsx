import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, wrap } from "../components/common";
import { pageHead } from "../config/site";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "Information about privacy and inquiry handling on the PGI website.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Website information"
        title="PRIVACY POLICY"
        text="A clear overview of how this website handles your information."
      />
      <article className={`${wrap} max-w-4xl space-y-8 py-20`}>
        <p className="border-l-2 border-primary bg-muted p-5 text-sm leading-7">
          Draft website policy — subject to PGI’s review and approval before publication.
        </p>
        {[
          [
            "Information you enter",
            "The inquiry form asks for your name, company, telephone number, email address, manufacturing requirement and message. In the current version, these details remain on the page; they are not submitted to or stored by PGI through the website.",
          ],
          [
            "Sharing your inquiry",
            "If you choose to open your email app or share an inquiry through WhatsApp once verified contact details are configured, the information is handled by the service you select under that service’s privacy terms.",
          ],
          [
            "External services",
            "Photographs are delivered through hosted asset storage. The website loads a web font from Google Fonts. These providers may receive standard connection information, such as your IP address, when resources load. No advertising or visitor analytics have been intentionally added to this website.",
          ],
          [
            "Your choices",
            "Only share information needed to describe your manufacturing requirement. Do not include confidential drawings or sensitive personal information until an appropriate sharing arrangement is agreed.",
          ],
          [
            "Updates and questions",
            "This policy should be updated if PGI enables inquiry storage, email delivery, analytics or other services. For questions, use the contact page after the business contact information has been verified.",
          ],
        ].map(([title, text]) => (
          <section key={title}>
            <h2 className="font-display text-xl font-semibold">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
          </section>
        ))}
        <Link to="/contact" className="inline-block text-sm text-primary">
          Contact PGI →
        </Link>
      </article>
    </>
  );
}
