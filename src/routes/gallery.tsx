import { createFileRoute } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useState } from "react";
import { CTASection, PageHero, wrap } from "../components/common";
import { images } from "../config/images";
import { pageHead } from "../config/site";
const entries = [
  ["factory", "Factory Overview", "Workshop overview"],
  ["gear-hobbing", "Machinery", "Gear hobbing machine"],
  ["gear-grinder", "Manufacturing Process", "Gear grinding process"],
  ["helical-gears", "Gear Components", "Helical gear components"],
  ["vertical-milling", "Machinery", "Vertical milling machine"],
  ["industry-5", "Workshop Environment", "Industrial workshop"],
  ["quality", "Manufacturing Process", "Component inspection"],
  ["spur-gears", "Gear Components", "Spur gear components"],
  ["slotter-machine", "Machinery", "Slotter machine"],
];
export const Route = createFileRoute("/gallery")({
  validateSearch: (s: Record<string, unknown>): { category?: string } => ({
    category: typeof s["category"] === "string" ? s["category"] : "All Images",
  }),
  head: () =>
    pageHead(
      "Factory Gallery",
      "Explore illustrative machinery, gear components, manufacturing processes and industrial workshop photography.",
    ),
  component: Gallery,
});
function Gallery() {
  const { category = "All Images" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [selected, setSelected] = useState<number | null>(null);
  const cats = [
    "All Images",
    "Factory Overview",
    "Machinery",
    "Manufacturing Process",
    "Gear Components",
    "Workshop Environment",
  ];
  const current = cats.includes(category) ? category : "All Images";
  const visible = entries.filter((e) => current === "All Images" || e[1] === current);
  const item = selected === null ? undefined : visible[selected];
  return (
    <>
      <PageHero
        eyebrow="An engineering perspective"
        title="THE DETAILS MAKE THE DIFFERENCE."
        text="Explore machinery, manufacturing processes and the components that power industrial applications."
      />
      <section className={`${wrap} py-16`}>
        <div className="mb-8 border-l-2 border-primary bg-muted p-5 text-xs leading-6 text-muted-foreground">
          This gallery currently contains illustrative photographs, not PGI’s actual premises,
          machines or products. Genuine factory photographs will replace them when supplied.
        </div>
        <div className="mb-8 flex flex-wrap gap-2 sm:mb-10">
          {cats.map((c) => (
            <button
              key={c}
              aria-pressed={current === c}
              onClick={() => {
                setSelected(null);
                navigate({ search: { category: c } });
              }}
              className={`min-h-10 rounded-md border px-3.5 text-xs font-semibold transition-colors sm:min-h-11 sm:px-4 ${current === c ? "border-primary bg-primary text-primary-foreground shadow-xs" : "border-border bg-card text-foreground hover:border-primary/60 hover:text-primary"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {visible.map((entry, i) => (
            <button
              key={entry[0]}
              aria-label={`View ${entry[2]}`}
              onClick={() => setSelected(i)}
              className={`group relative block w-full overflow-hidden rounded-lg text-left ${visible.length % 2 === 1 && i === visible.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
            >
              <img
                src={images[entry[0]!]}
                alt={entry[2] + " — illustrative photograph"}
                width="600"
                height="500"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-secondary/85 via-secondary/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-secondary-foreground sm:p-5">
                <span className="text-xs font-medium sm:text-sm">{entry[2]}</span>
                <Maximize2 size={15} className="shrink-0" />
              </div>
            </button>
          ))}
        </div>
        <Dialog.Root
          open={selected !== null}
          onOpenChange={(o) => {
            if (!o) setSelected(null);
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-secondary/95" />
            <Dialog.Content
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" && selected !== null)
                  setSelected((selected + 1) % visible.length);
                if (e.key === "ArrowLeft" && selected !== null)
                  setSelected((selected - 1 + visible.length) % visible.length);
              }}
              className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,900px)] -translate-x-1/2 -translate-y-1/2 text-secondary-foreground"
            >
              <Dialog.Title className="mb-4 text-lg font-medium">{item?.[2]}</Dialog.Title>
              <Dialog.Description className="mb-5 text-xs text-secondary-foreground/60">
                Illustrative photography — not PGI’s actual factory or products.
              </Dialog.Description>
              {item && (
                <img
                  src={images[item[0]!]}
                  alt={item[2]}
                  width="900"
                  height="750"
                  className="max-h-[65vh] w-full object-contain"
                />
              )}
              <div className="mt-6 flex items-center justify-between">
                <button
                  aria-label="Previous image"
                  onClick={() =>
                    setSelected(((selected ?? 0) - 1 + visible.length) % visible.length)
                  }
                  className="p-3"
                >
                  <ChevronLeft />
                </button>
                <span className="text-xs">
                  {(selected ?? 0) + 1} / {visible.length}
                </span>
                <button
                  aria-label="Next image"
                  onClick={() => setSelected(((selected ?? 0) + 1) % visible.length)}
                  className="p-3"
                >
                  <ChevronRight />
                </button>
              </div>
              <Dialog.Close aria-label="Close image" className="absolute top-0 right-0 p-2">
                <X />
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </section>
      <CTASection />
    </>
  );
}
