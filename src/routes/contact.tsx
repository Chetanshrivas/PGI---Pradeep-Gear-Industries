import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { button, Eyebrow, PageHero, wrap } from "../components/common";
import { pageHead, site, whatsappUrl } from "../config/site";
import { validateInquiry, type Inquiry } from "../config/inquiry";
export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { requirement?: string } => ({
    requirement: typeof s["requirement"] === "string" ? s["requirement"] : "",
  }),
  head: () =>
    pageHead(
      "Contact Us",
      "Discuss your gear manufacturing and customized industrial-component requirements with Pardeep Gear Industries, Faridabad.",
    ),
  component: Contact,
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

function buildDraft(d: Inquiry, rich = false) {
  const b = (s: string) => (rich ? `*${s}*` : s);
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Company", d.company],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Requirement", d.requirement],
  ];
  const body = rows
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${b(k)}: ${v.trim()}`)
    .join("\n");
  return `${b("New manufacturing inquiry — Pardeep Gear Industries")}\n\n${body}\n\n${b("Message")}\n${d.message.trim()}`;
}

const waButton =
  "inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-md bg-primary px-3 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90";

function waNumber(n: string) {
  const d = n.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
}

const outline =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary sm:flex-1";

function Contact() {
  const { requirement = "" } = Route.useSearch();
  const [data, setData] = useState<Inquiry>({
    name: "",
    company: "",
    phone: "",
    email: "",
    requirement,
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({});
  const [ready, setReady] = useState<Inquiry | null>(null);
  const [copied, setCopied] = useState("");
  const readyRef = useRef<HTMLDivElement>(null);
  const fields = [
    ["name", "Full Name"],
    ["company", "Company Name"],
    ["phone", "Phone Number"],
    ["email", "Email Address"],
    ["requirement", "Product / Machinery Requirement"],
  ] as const;

  useEffect(() => {
    if (!ready) return;
    readyRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }, [ready]);

  const summary: [string, string][] = ready
    ? [
        ["Name", ready.name],
        ["Company", ready.company],
        ["Phone", ready.phone],
        ["Email", ready.email],
        ["Requirement", ready.requirement],
        ["Message", ready.message],
      ]
    : [];
  const subject = ready ? `Manufacturing inquiry: ${ready.requirement}` : "";
  const plain = ready ? buildDraft(ready) : "";

  return (
    <>
      <PageHero
        eyebrow="Let’s start a conversation"
        title="LET’S BUILD SOMETHING PRECISE."
        text="Have a gear manufacturing requirement or need customized industrial components? Connect with PGI to discuss your project."
      />
      <TeethEdge />
      <section className={`${wrap} grid gap-10 py-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 lg:py-16`}>
        <div>
          <Eyebrow>Connect with PGI</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Good engineering starts
            <br />
            with a conversation.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            Share your application, drawings and manufacturing requirements. We’ll help identify the
            next steps for your component.
          </p>
          <div className="mt-7 space-y-6">
            <div className="flex gap-4">
              <MapPin className="shrink-0 text-primary" size={20} />
              <div>
                <h3 className="font-display text-xs font-semibold">Factory Location</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {site.address || site.location}
                </p>
                <p className="mt-1.5 font-mono text-xs text-foreground">GSTIN: {site.gstin}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="shrink-0 text-primary" size={20} />
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xs font-semibold">Call our team</h3>
                <div className="mt-2 divide-y divide-border border-y border-border">
                  {site.people.map((person) => (
                    <div key={person.name} className="flex items-start justify-between gap-3 py-2.5">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">{person.name}</p>
                        <p className="text-xs text-muted-foreground">{person.role}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-0.5 text-xs tabular-nums">
                        {person.phones.map((n) => (
                          <a
                            key={n}
                            href={`tel:${n.replace(/\s+/g, "")}`}
                            className="font-medium text-foreground hover:text-primary"
                          >
                            {n}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Office / Factory: {site.landlines.join(" · ")}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="shrink-0 text-primary" size={20} />
              <div>
                <h3 className="font-display text-xs font-semibold">Business Email</h3>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1.5 block text-sm font-medium text-foreground hover:text-primary"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
          <div className="mt-7 rounded-lg border border-border bg-muted p-5">
            <MapPin size={22} className="text-primary" />
            <h3 className="mt-3 font-display text-base font-bold">
              N.I.T. Faridabad Industrial Area
            </h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              56 D-1/4, Industrial Area (Near Oswal Electricals), N.I.T. Faridabad - 121001,
              Haryana.
            </p>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              Open in Google Maps <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5 shadow-xs sm:p-8">
          <p className="text-[11px] font-medium text-primary">Step 1 of 2 · Your details</p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight">
            Tell us about your requirement.
          </h2>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            {site.email
              ? "Prepare your inquiry here, then send it by WhatsApp or email in one tap."
              : "Prepare an inquiry draft. This website does not currently send or store inquiries."}
          </p>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const result = validateInquiry(data);
              setErrors(result);
              setCopied("");
              setReady(Object.keys(result).length ? null : { ...data });
            }}
            className="mt-7"
          >
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {fields.map(([key, label]) => (
                <div key={key} className={key === "requirement" ? "sm:col-span-2" : ""}>
                  <label htmlFor={key} className="mb-1.5 block text-xs font-semibold">
                    {label}
                    {key !== "company" && " *"}
                  </label>
                  <input
                    id={key}
                    type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
                    autoComplete={
                      key === "name"
                        ? "name"
                        : key === "company"
                          ? "organization"
                          : key === "phone"
                            ? "tel"
                            : key === "email"
                              ? "email"
                              : "off"
                    }
                    value={data[key]}
                    aria-invalid={!!errors[key]}
                    aria-describedby={errors[key] ? `${key}-error` : undefined}
                    onChange={(e) => setData({ ...data, [key]: e.target.value })}
                    className="h-11 w-full rounded-md border border-border bg-background px-3 text-sm transition-colors focus:border-primary focus:outline-hidden"
                  />
                  {errors[key] && (
                    <p id={`${key}-error`} className="mt-1.5 text-xs text-destructive">
                      {errors[key]}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <label htmlFor="message" className="mt-4 mb-1.5 block text-xs font-semibold sm:mt-5">
              Message *
            </label>
            <textarea
              id="message"
              value={data.message}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              onChange={(e) => setData({ ...data, message: e.target.value })}
              placeholder="Tell us about your application, components and specifications…"
              rows={5}
              className="w-full resize-y rounded-md border border-border bg-background p-3 text-sm transition-colors focus:border-primary focus:outline-hidden"
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-xs text-destructive">
                {errors.message}
              </p>
            )}
            <p className="my-4 text-[10px] leading-5 text-muted-foreground">
              Your information remains on this page until you choose to share it. Fields marked *
              are required.
            </p>
            <button type="submit" className={`${button} w-full sm:w-auto`}>
              Prepare Inquiry
              <ArrowUpRight size={17} />
            </button>
          </form>

          {ready && (
            <div
              ref={readyRef}
              role="status"
              className="mt-7 scroll-mt-28 overflow-hidden rounded-lg border border-primary/30 bg-background"
            >
              <div className="flex items-start gap-3 border-b border-border bg-muted px-4 py-4 sm:px-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-primary">Step 2 of 2 · Send it</p>
                  <p className="mt-0.5 font-display text-base leading-tight font-semibold">
                    Your inquiry is ready
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    It hasn’t been sent yet. Choose how you’d like to send it to PGI.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-border px-4 sm:px-5">
                {summary
                  .filter(([, v]) => v.trim())
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[88px_1fr] gap-3 py-2.5 text-xs">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="min-w-0 font-medium break-words whitespace-pre-wrap">{v}</dd>
                    </div>
                  ))}
              </dl>

              <div className="space-y-3 border-t border-border p-4 sm:p-5">
                {whatsappUrl(ready.requirement) && (
                  <div>
                    <p className="mb-2 text-[11px] text-muted-foreground">
                      Send on WhatsApp · same message to either number
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[site.phone, site.secondaryPhone].filter(Boolean).map((num) => (
                        <a
                          key={num}
                          target="_blank"
                          rel="noreferrer"
                          href={`https://wa.me/${waNumber(num)}?text=${encodeURIComponent(buildDraft(ready, true))}`}
                          className={waButton}
                        >
                          <MessageCircle size={15} className="shrink-0" />
                          <span className="truncate">{num}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2.5">
                  {site.email && (
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(plain)}`}
                      className={outline}
                    >
                      <Mail size={16} className="text-primary" />
                      Send via Gmail
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(plain);
                        setCopied("Inquiry copied. It has not been sent.");
                      } catch {
                        setCopied("Copy is unavailable. Open “View full message” and copy it manually.");
                      }
                    }}
                    className={outline}
                  >
                    {copied.startsWith("Inquiry copied") ? (
                      <Check size={16} className="text-primary" />
                    ) : (
                      <Copy size={16} className="text-primary" />
                    )}
                    {copied.startsWith("Inquiry copied") ? "Copied" : "Copy inquiry"}
                  </button>
                </div>
              </div>

              {(copied || site.email) && (
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 pb-4 text-xs sm:px-5">
                  {site.email && (
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plain)}`}
                      className="min-h-8 py-1.5 text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                    >
                      Prefer your default email app?
                    </a>
                  )}
                  {copied && <p className="py-1.5 text-primary">{copied}</p>}
                </div>
              )}

              <details className="border-t border-border px-4 py-3 text-xs sm:px-5">
                <summary className="cursor-pointer font-semibold">View full message</summary>
                <textarea
                  readOnly
                  value={plain}
                  rows={9}
                  className="mt-3 w-full rounded-md border border-border bg-muted p-3 text-xs leading-6 outline-hidden"
                />
              </details>
            </div>
          )}
        </div>
      </section>
    </>
  );
}