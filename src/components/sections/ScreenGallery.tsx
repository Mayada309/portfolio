"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { type Screen, type ScreenGroup, screenGroups } from "@/data/portfolio";
import { accentVar, cn } from "@/lib/accent";

function BrowserBar({ address, accent }: { address: string; accent: ScreenGroup["accent"] }) {
  return (
    <div
      className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-2"
      style={{ backgroundColor: `color-mix(in oklab, ${accentVar[accent]} 45%, var(--paper))` }}
    >
      <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-coral" />
      <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-butter" />
      <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-mint" />
      <span className="ml-2 min-w-0 flex-1 truncate rounded-full border-[1.5px] border-ink bg-paper px-3 py-0.5 text-[0.7rem] font-bold text-ink-soft">
        {address}
      </span>
    </div>
  );
}

function ScreenTile({
  group,
  screen,
  featured,
  wideOnSmall,
  onOpen,
}: {
  group: ScreenGroup;
  screen: Screen;
  featured: boolean;
  wideOnSmall: boolean;
  onOpen: () => void;
}) {
  return (
    <li className={cn(featured && "sm:col-span-2 lg:row-span-2", wideOnSmall && "sm:col-span-2 lg:col-span-1")}>
      <button
        type="button"
        onClick={onOpen}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper text-left shadow-pop outline-none transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-pop-lg focus-visible:-translate-y-1 focus-visible:shadow-pop-lg focus-visible:ring-4 focus-visible:ring-purple/40"
      >
        <BrowserBar address={group.address} accent={group.accent} />
        <span className={cn("relative block overflow-hidden bg-cream", featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[16/10]")}>
          <Image
            src={screen.image.src}
            alt={screen.image.alt}
            fill
            sizes={featured ? "(min-width: 1024px) 760px, (min-width: 640px) 90vw, 100vw" : "(min-width: 1024px) 560px, (min-width: 640px) 45vw, 100vw"}
            className="object-cover object-[left_top] transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper px-2.5 py-1 text-xs font-bold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Expand className="size-3.5" aria-hidden="true" /> View
          </span>
        </span>
        <span className="block border-t-2 border-ink px-4 py-3">
          <span className="block font-display text-lg font-semibold leading-tight">{screen.title}</span>
          <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{screen.caption}</span>
        </span>
      </button>
    </li>
  );
}

type Open = { group: ScreenGroup; index: number } | null;

function Lightbox({ open, onClose, onStep }: { open: Open; onClose: () => void; onStep: (d: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onStep]);

  const screen = open ? open.group.screens[open.index] : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="lightbox-title"
      className="m-auto max-h-[94vh] w-[min(96vw,1200px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
    >
      {open && screen ? (
        <div className="flex max-h-[94vh] flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-pop-lg">
          <BrowserBar address={open.group.address} accent={open.group.accent} />
          <div className="min-h-0 flex-1 overflow-auto bg-cream">
            <Image
              key={screen.id}
              src={screen.image.src}
              alt={screen.image.alt}
              width={screen.image.width}
              height={screen.image.height}
              sizes="(min-width: 1240px) 1200px, 96vw"
              className="block h-auto w-full"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t-2 border-ink px-4 py-3 sm:px-5">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                {open.group.company} · {open.index + 1} / {open.group.screens.length}
              </p>
              <h3 id="lightbox-title" className="font-display text-xl font-semibold leading-tight">
                {screen.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onStep(-1)}
                aria-label="Previous screen"
                className="grid size-11 place-items-center rounded-full border-2 border-ink bg-butter transition-transform hover:-translate-y-0.5"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                aria-label="Next screen"
                className="grid size-11 place-items-center rounded-full border-2 border-ink bg-butter transition-transform hover:-translate-y-0.5"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid size-11 place-items-center rounded-full border-2 border-ink bg-paper transition-transform hover:-translate-y-0.5"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export function ScreenGallery() {
  const [open, setOpen] = useState<Open>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) =>
      setOpen((o) => (o ? { ...o, index: (o.index + d + o.group.screens.length) % o.group.screens.length } : o)),
    [],
  );

  return (
    <div className="mt-20 space-y-16 md:mt-28">
      <Reveal>
        <p className="font-hand text-3xl text-purple">…and the real thing</p>
        <h3 className="mt-1 font-display text-[clamp(1.9rem,4.5vw,3rem)] font-semibold leading-tight tracking-tight">
          Screens from the products
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft text-pretty">
          Actual screens from the work, no illustrations. Click any screen for the full view.
        </p>
      </Reveal>

      {screenGroups.map((group) => (
        <section key={group.id} aria-labelledby={`${group.id}-screens`}>
          <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h4 id={`${group.id}-screens`} className="flex items-center gap-2 font-display text-2xl font-semibold">
                <span
                  aria-hidden="true"
                  className="size-3.5 rounded-full border-2 border-ink"
                  style={{ backgroundColor: accentVar[group.accent] }}
                />
                {group.label}
              </h4>
              <p className="mt-1 text-ink-soft">{group.note}</p>
            </div>
            <a
              href={group.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-4 text-sm font-bold transition-transform hover:-translate-y-0.5"
            >
              Visit {group.company} <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
          {/* Multiples of 3: a 2×2 featured tile + the rest fills a 3-column grid exactly. Otherwise a plain 2-column grid. */}
          <ul
            className={cn(
              "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6",
              group.screens.length % 3 === 0 && "lg:grid-cols-3",
            )}
          >
            {group.screens.map((s, i) => (
              <ScreenTile
                key={s.id}
                group={group}
                screen={s}
                featured={i === 0 && group.screens.length % 3 === 0}
                wideOnSmall={i === group.screens.length - 1 && group.screens.length % 3 === 0}
                onOpen={() => setOpen({ group, index: i })}
              />
            ))}
          </ul>
        </section>
      ))}

      <Lightbox open={open} onClose={close} onStep={step} />
    </div>
  );
}
