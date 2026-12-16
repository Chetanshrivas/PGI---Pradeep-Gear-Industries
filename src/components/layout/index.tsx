import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { site, whatsappUrl } from "../../config/site";
import { button, wrap } from "../common";
const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Machinery", "/machinery"],
  ["Products", "/products"],
  ["Capabilities", "/capabilities"],
  ["Contact", "/contact"],
] as const;
const tickerItems = [
  "Specialist in Spiral Bevel Cutting, CNC Turning, VMC Components & Gear Teeth Hard & Ground",
  `Call / WhatsApp: ${site.phone} · ${site.secondaryPhone}`,
  "56 D-1/4, Industrial Area (Near Oswal Electricals), N.I.T. Faridabad",
  `Email: ${site.email}`,
  `GSTIN: ${site.gstin}`,
];
export function Brand() {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <span className="font-display text-[28px] leading-none font-extrabold tracking-tighter sm:text-[34px]">
        PGI<span className="text-primary">.</span>
      </span>
      <span className="border-l border-current/25 pl-2.5 text-[8px] leading-[1.45] font-semibold tracking-[0.15em] sm:pl-3">
        PARDEEP GEAR
        <br />
        INDUSTRIES
      </span>
    </span>
  );
}
function TopTicker() {
  return (
    <div className="overflow-hidden bg-primary text-primary-foreground">
      <Link
        to="/contact"
        search={{ requirement: "" }}
        aria-label="PGI contact and specialties announcement"
        className="group flex h-8 items-center whitespace-nowrap text-[11px] font-medium tracking-[0.02em] sm:h-9 sm:text-xs"
      >
        <div className="flex w-max items-center gap-8 animate-marquee-fast group-hover:paused">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} aria-hidden={i >= tickerItems.length} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="size-1.5 rounded-full bg-primary-foreground/60" />
            </span>
          ))}
        </div>
      </Link>
    </div>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setReady(true);
    const update = () => setScrolled(window.scrollY > 35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", close);
    };
  }, [open]);
  const wa = whatsappUrl("a manufacturing requirement");
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <TopTicker />
        <div
          className={`border-b transition-all duration-300 ${scrolled ? "border-border bg-background/95 text-foreground shadow-sm backdrop-blur-md" : "border-transparent bg-transparent text-secondary-foreground"}`}
        >
          <div
            className={`${wrap} flex ${scrolled ? "h-16" : "h-18 sm:h-20"} items-center justify-between gap-4 transition-all duration-300`}
          >
            <Link to="/" aria-label="PGI home" className="shrink-0">
              <Brand />
            </Link>
            <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
              {navigation.map(([name, to]) => {
                const active = path === to || (to !== "/" && path.startsWith(to));
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`relative py-2 text-xs font-semibold transition-colors hover:text-primary ${active ? "text-primary" : scrolled ? "text-foreground/80" : "text-secondary-foreground/90"}`}
                  >
                    {name}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={`tel:${site.phone}`}
                aria-label="Call PGI"
                className={`inline-flex size-10 items-center justify-center rounded-md border transition-colors sm:hidden ${scrolled ? "border-border text-foreground hover:border-primary hover:text-primary" : "border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10"}`}
              >
                <Phone size={17} />
              </a>
              <Link
                to="/contact"
                search={{ requirement: "" }}
                className={`${button.replace("inline-flex", "")} hidden min-h-10 px-5 text-xs sm:inline-flex`}
              >
                Get a Quote
                <ArrowUpRight size={14} />
              </Link>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp PGI"
                  className="hidden p-2 transition-colors hover:text-primary sm:block"
                >
                  <MessageCircle size={21} />
                </a>
              ) : (
                <Link to="/contact" aria-label="WhatsApp contact options" className="hidden p-2 sm:block">
                  <MessageCircle size={21} />
                </Link>
              )}
              <button
                type="button"
                aria-label="Open navigation"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className={`inline-flex size-10 items-center justify-center rounded-md border transition-colors xl:hidden ${scrolled ? "border-border text-foreground hover:border-primary" : "border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10"}`}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>
      {ready && (
        <span data-testid="app-ready" className="sr-only">
          Navigation ready
        </span>
      )}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background text-foreground xl:hidden">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
            <Link to="/" aria-label="PGI home" onClick={() => setOpen(false)}>
              <Brand />
            </Link>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground hover:border-primary hover:text-primary"
            >
              <X size={20} />
            </button>
          </div>
          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-5"
          >
            {[...navigation, ["Factory Gallery", "/gallery"] as const].map(([name, to]) => {
              const active = path === to || (to !== "/" && path.startsWith(to));
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-base font-semibold transition-colors ${active ? "bg-accent text-primary" : "text-foreground hover:bg-muted"}`}
                  onClick={() => setOpen(false)}
                >
                  <span>{name}</span>
                  <ChevronRight size={17} className={active ? "text-primary" : "text-muted-foreground"} />
                </Link>
              );
            })}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5">
              <a
                href={`tel:${site.phone}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground hover:border-primary"
              >
                <Phone size={15} className="text-primary" />
                Call Now
              </a>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground hover:border-primary"
                >
                  <MessageCircle size={15} className="text-primary" />
                  WhatsApp
                </a>
              )}
            </div>
            <div className="mt-4 rounded-lg bg-muted p-4 text-xs leading-6 text-muted-foreground">
              <div className="space-y-2">
                {site.people.map((person) => (
                  <div key={person.name} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{person.name}</p>
                      <p className="text-[11px] leading-4">{person.role}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end tabular-nums">
                      {person.phones.map((n) => (
                        <a key={n} href={`tel:${n.replace(/\s+/g, "")}`} className="text-foreground">
                          {n}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3">{site.address}</p>
              <p className="mt-1 font-mono text-[11px]">GSTIN: {site.gstin}</p>
            </div>
            <div className="mt-4 pb-4">
              <Link
                to="/contact"
                search={{ requirement: "" }}
                className={`${button} w-full`}
                onClick={() => setOpen(false)}
              >
                Get a Quote <ArrowUpRight size={17} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
export function Footer() {
  const wa = whatsappUrl("a manufacturing requirement");
  const heading = "mb-3 text-[11px] font-medium text-secondary-foreground/45 lg:mb-5";
  const list = "flex flex-wrap gap-2 lg:flex-col lg:gap-3.5";
  const chip =
    "rounded-full border border-secondary-foreground/15 px-3 py-1.5 text-[11px] text-secondary-foreground/75 transition-colors hover:border-primary hover:text-primary lg:rounded-none lg:border-0 lg:p-0 lg:text-xs lg:text-secondary-foreground/60";
  const action =
    "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-secondary-foreground/20 px-3 text-xs font-semibold transition-colors hover:border-primary hover:text-primary";

  return (
    <footer className="relative mt-4 bg-secondary text-secondary-foreground">
      <svg aria-hidden="true" className="absolute inset-x-0 -top-[15px] block h-4 w-full">
        <defs>
          <pattern id="pgi-teeth-up" width="24" height="16" patternUnits="userSpaceOnUse">
            <path d="M0 16 L5 3 L19 3 L24 16 Z" className="fill-secondary" />
            <path d="M0 16 L5 3 L19 3 L24 16" className="fill-none stroke-primary" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pgi-teeth-up)" />
      </svg>

      <div className={`${wrap} pt-10 pb-8 lg:pt-16 lg:pb-10`}>
        <div className="grid gap-9 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr] lg:gap-12">
          <div className="order-1">
            <Link to="/" aria-label="PGI home" className="inline-block">
              <Brand />
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-6 text-secondary-foreground/55">
              Precision-engineered gears and industrial components. Manufactured with purpose in
              Faridabad, India.
            </p>
            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-secondary-foreground/75">
              <MapPin size={14} className="mt-0.5 shrink-0 text-primary" />
              {site.address}
            </p>
            <p className="mt-2 pl-[22px] font-mono text-[11px] text-secondary-foreground/50">
              GSTIN: {site.gstin}
            </p>
          </div>

          <div className="order-2 lg:order-4">
            <h3 className={heading}>Let’s Connect</h3>
            <p className="text-xs leading-6 text-secondary-foreground/60">
              Have a manufacturing requirement? Start a conversation with our team.
            </p>
            <Link to="/contact" className={`${button} mt-4 w-full lg:w-auto`}>
              Discuss Your Project
              <ArrowUpRight size={15} />
            </Link>
            <div className="mt-2.5 flex gap-2.5">
              <a href={`tel:${site.phone}`} className={action}>
                <Phone size={14} className="text-primary" />
                Call
              </a>
              {wa ? (
                <a href={wa} target="_blank" rel="noreferrer" className={action}>
                  <MessageCircle size={14} className="text-primary" />
                  WhatsApp
                </a>
              ) : (
                <Link to="/contact" className={action}>
                  <MessageCircle size={14} className="text-primary" />
                  WhatsApp
                </Link>
              )}
            </div>
            <div className="mt-4 divide-y divide-secondary-foreground/10 border-y border-secondary-foreground/10 text-xs">
              {site.people.map((person) => (
                <div key={person.name} className="flex items-start justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="font-semibold text-secondary-foreground">{person.name}</p>
                    <p className="mt-0.5 text-[10px] text-secondary-foreground/50">{person.role}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-0.5 tabular-nums text-secondary-foreground/75">
                    {person.phones.map((n) => (
                      <a
                        key={n}
                        href={`tel:${n.replace(/\s+/g, "")}`}
                        className="transition-colors hover:text-primary"
                      >
                        {n}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="mt-3 flex items-center gap-2 text-xs break-all text-secondary-foreground/75 hover:text-primary"
              >
                <Mail size={13} className="shrink-0 text-primary" />
                {site.email}
              </a>
            )}
            {site.socials.some((social) => social.url.trim()) && (
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-secondary-foreground/70">
                {site.socials
                  .filter((social) => social.url.trim())
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:text-primary hover:underline"
                    >
                      {social.label}
                    </a>
                  ))}
              </div>
            )}
          </div>

          <div className="order-3 hidden lg:order-2 lg:block">
            <h3 className={heading}>Explore PGI</h3>
            <div className={list}>
              {navigation.slice(1).map(([name, to]) => (
                <Link key={to} to={to} className={chip}>
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div className="order-4 hidden lg:order-3 lg:block">
            <h3 className={heading}>Our Expertise</h3>
            <div className={list}>
              {["Gear Products", "Transmission Components", "Precision Components"].map(
                (category) => (
                  <Link
                    key={category}
                    to="/products"
                    search={{ category, q: "" }}
                    className={chip}
                  >
                    {category}
                  </Link>
                ),
              )}
              <Link to="/machinery" className={chip}>
                Manufacturing Machinery
              </Link>
              <Link to="/gallery" className={chip}>
                Factory Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10">
        <div
          className={`${wrap} flex flex-col gap-3 py-5 text-[10px] text-secondary-foreground/45 sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>© {new Date().getFullYear()} Pardeep Gear Industries. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms & Conditions
            </Link>
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",
                })
              }
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              Back to Top
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

const chatChips = [
  ["Gear cutting", "gear cutting"],
  ["Spiral bevel", "spiral bevel gear cutting"],
  ["CNC / VMC parts", "CNC turning and VMC components"],
  ["I have a drawing", "a part to be made from my drawing"],
] as const;

function tring(ctx: AudioContext) {
  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, now);
  out.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
  out.gain.setValueAtTime(0.12, now + 0.4);
  out.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
  out.connect(ctx.destination);

  const trem = ctx.createGain();
  trem.gain.value = 0.5;
  const depth = ctx.createGain();
  depth.gain.value = 0.5;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 26;
  lfo.connect(depth);
  depth.connect(trem.gain);
  trem.connect(out);

  [1760, 2349].forEach((freq) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.connect(trem);
    osc.start(now);
    osc.stop(now + 0.9);
  });
  lfo.start(now);
  lfo.stop(now + 0.9);
}

export function FloatingContact() {
  const wa = whatsappUrl("a manufacturing requirement");
  const [show, setShow] = useState(false);
  const [ready, setReady] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchend", "click"] as const;
    const unlock = () => {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) {
        if (!ctxRef.current) ctxRef.current = new AC();
        void ctxRef.current.resume();
      }
      events.forEach((e) => window.removeEventListener(e, unlock));
    };
    events.forEach((e) => window.addEventListener(e, unlock, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, unlock));
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setShow(true);
      const ctx = ctxRef.current;
      if (ctx && ctx.state === "running") tring(ctx);
    }, 10000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setReady(true), 900);
    return () => window.clearTimeout(t);
  }, [show]);

  const close = () => {
    setShow(false);
    setReady(false);
  };

  const fab =
    "fixed right-5 bottom-5 z-20 flex size-12 items-center justify-center rounded-full border border-primary/60 bg-secondary text-primary shadow-xl";
  const chipClass =
    "rounded-md border border-border bg-background px-2 py-1.5 text-center text-[11px] font-semibold transition-colors hover:border-primary hover:text-primary";
  const closeBtn =
    "grid shrink-0 place-items-center rounded-full transition-colors hover:bg-foreground/10";

  const fabInner = (
    <>
      <span className={show ? "pgi-ring" : ""}>
        <MessageCircle size={22} />
      </span>
      {show && (
        <span className="absolute -top-1 -right-1 flex size-4">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
            1
          </span>
        </span>
      )}
    </>
  );

  const openLink = (className: string, children: ReactNode) =>
    wa ? (
      <a href={wa} target="_blank" rel="noreferrer" onClick={close} className={className}>
        {children}
      </a>
    ) : (
      <Link to="/contact" search={{ requirement: "" }} onClick={close} className={className}>
        {children}
      </Link>
    );

  return (
    <>
      <style>{`@media (prefers-reduced-motion:no-preference){.pgi-pop{transform-origin:bottom right;animation:pgi-pop .4s cubic-bezier(.2,.8,.2,1) both}.pgi-ring{display:inline-flex;animation:pgi-ring .8s ease-in-out 2}@keyframes pgi-pop{from{opacity:0;transform:translateY(8px) scale(.97)}}@keyframes pgi-ring{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(4deg)}}}`}</style>

      {show && (
        <div
          role="dialog"
          aria-label="Chat with PGI"
          className="pgi-pop fixed right-5 bottom-[74px] z-20 w-[min(280px,calc(100vw-2.5rem))] text-foreground sm:w-[260px]"
        >
          <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-background py-2 pr-1.5 pl-2.5 shadow-lg sm:hidden">
            {openLink(
              "flex min-w-0 flex-1 items-center gap-2.5",
              <>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-display text-xs font-extrabold text-primary-foreground">
                  P
                </span>
                <span className="min-w-0">
                  <span className="block text-xs leading-tight font-semibold">PGI Sales Desk</span>
                  <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                    Hello! How can I help you today?
                  </span>
                </span>
              </>,
            )}
            <button type="button" aria-label="Close chat" onClick={close} className={`${closeBtn} size-7`}>
              <X size={14} />
            </button>
          </div>

          <div className="hidden overflow-hidden rounded-xl border border-border bg-background shadow-xl sm:block">
            <div className="h-0.5 bg-primary" />
            <div className="flex items-center gap-2.5 bg-secondary px-3.5 py-2.5 text-secondary-foreground">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-display text-xs font-extrabold text-primary-foreground">
                P
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] leading-tight font-semibold">PGI Sales Desk</p>
                <p className="mt-0.5 text-[10px] text-secondary-foreground/60">
                  Pardeep Gear Industries
                </p>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={close}
                className={`${closeBtn} size-6 text-secondary-foreground/70 hover:text-secondary-foreground`}
              >
                <X size={14} />
              </button>
            </div>

            <div className="bg-muted px-3.5 py-3">
              <div className="rounded-xl rounded-tl-sm border border-border bg-background px-3 py-2 text-xs leading-[18px]">
                {ready ? (
                  <>
                    <p className="font-semibold">Hello! How can I help you today?</p>
                    <p className="mt-0.5 text-muted-foreground">
                      Gears, spiral bevel or CNC / VMC parts? Share your drawing or sample.
                    </p>
                  </>
                ) : (
                  <span className="flex h-[18px] items-center gap-1" aria-label="Typing">
                    {[0, 120, 240].map((d) => (
                      <span
                        key={d}
                        style={{ animationDelay: `${d}ms` }}
                        className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      />
                    ))}
                  </span>
                )}
              </div>

              {ready && (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {chatChips.map(([label, requirement]) => {
                    const href = whatsappUrl(requirement);
                    return href ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={close}
                        className={chipClass}
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        key={label}
                        to="/contact"
                        search={{ requirement }}
                        onClick={close}
                        className={chipClass}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {ready &&
              openLink(
                "flex items-center justify-center gap-2 bg-primary py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90",
                <>
                  <MessageCircle size={14} />
                  Chat on WhatsApp
                </>,
              )}
          </div>
        </div>
      )}

      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with PGI on WhatsApp"
          onClick={show ? close : undefined}
          className={fab}
        >
          {fabInner}
        </a>
      ) : (
        <Link
          to="/contact"
          search={{ requirement: "" }}
          aria-label="Discuss a requirement"
          onClick={show ? close : undefined}
          className={fab}
        >
          {fabInner}
        </Link>
      )}
    </>
  );
}