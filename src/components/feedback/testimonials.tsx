import { useEffect, useState } from "react";
import { Pause, Play, Quote, Star } from "lucide-react";
import { Eyebrow, wrap } from "../common";

const reviews = [
  {
    text: "We got hobbing machine spares made from PGI. Fit was perfect on the first trial and the finish was better than the original part.",
    name: "Rakesh Sharma",
    role: "Maintenance Head, Auto Components Unit",
    city: "Faridabad",
  },
  {
    text: "Needed 200 helical gears on a tight timeline. They checked our drawing, suggested a small change and delivered on the promised date.",
    name: "Amit Gupta",
    role: "Purchase Manager, Gearbox Assembler",
    city: "Gurugram",
  },
  {
    text: "Our old conveyor sprockets were worn out and nobody had the drawing. PGI measured the sample and remade them exactly. Really impressed.",
    name: "Sandeep Malik",
    role: "Plant Engineer, Packaging Line",
    city: "Sonipat",
  },
  {
    text: "Honest people, clear pricing and they pick up the phone. The spline shafts have been running for months without a single issue.",
    name: "Vikram Chauhan",
    role: "Owner, Agricultural Machinery Works",
    city: "Ludhiana",
  },
  {
    text: "Got custom worm and worm wheel sets made for a lifting machine. Smooth, quiet and well packed. We now send all our gear work to them.",
    name: "Neha Arora",
    role: "Director, Material Handling Equipment",
    city: "Noida",
  },
  {
    text: "Small batch, odd sizes, urgent requirement — they still handled it properly. The quality check report gave us real confidence.",
    name: "Harpreet Singh",
    role: "Production In-charge, Machine Builder",
    city: "Delhi",
  },
];

function Card({
  review,
  index,
}: {
  review: (typeof reviews)[number];
  index: number;
}) {
  const initials = review.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <figure
      className={`flex w-[252px] shrink-0 flex-col justify-between rounded-lg border border-border bg-white p-4 shadow-xs transition-shadow duration-300 hover:shadow-md sm:w-[320px] sm:p-5 ${
        index % 2 === 0 ? "translate-y-3" : ""
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5 text-primary">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <Quote size={18} className="text-primary/25" />
        </div>

        <blockquote className="mt-3 text-[13px] leading-6 text-foreground/80">
          “{review.text}”
        </blockquote>
      </div>

      <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-3.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary font-display text-xs font-bold text-primary-foreground">
          {initials}
        </span>

        <span className="min-w-0">
          <span className="block text-[13px] font-bold text-foreground">{review.name}</span>
          <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
            {review.role} · {review.city}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  return (
    <section
      aria-label="Client reviews"
      className="relative isolate overflow-hidden bg-muted py-10 text-foreground lg:py-14"
    >
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 size-72 rounded-full bg-white/80 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-72 rounded-full bg-white/70 blur-3xl" />

      <div
        className={`${wrap} mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end`}
      >
        <div>
          <Eyebrow>What our clients say</Eyebrow>
          <h2 className="max-w-2xl font-display text-2xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-4xl">
            Parts that fit. People who come back.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex min-h-9 shrink-0 items-center gap-2 self-start rounded-md border border-border bg-white px-4 text-xs font-semibold transition-colors hover:border-primary hover:text-primary sm:self-auto"
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? "Pause reviews" : "Play reviews"}
        </button>
      </div>

      <div className="group relative overflow-hidden py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-muted to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-muted to-transparent sm:w-24" />

        <div
          className={`flex w-max gap-3.5 sm:gap-4 ${
            playing
              ? "animate-[marquee_60s_linear_infinite] group-hover:[animation-play-state:paused]"
              : "[animation-play-state:paused]"
          }`}
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-start gap-3.5 pr-3.5 sm:gap-4 sm:pr-4"
              aria-hidden={group === 1}
            >
              {reviews.map((review, index) => (
                <Card key={`${group}-${index}`} review={review} index={index} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}