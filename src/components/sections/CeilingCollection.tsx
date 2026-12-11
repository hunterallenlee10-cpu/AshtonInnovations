"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photosByGroup, type Photo, type PhotoGroup } from "@/data/photos";
import { GalleryModal } from "@/components/collection/GalleryModal";
import { ProjectCaption } from "@/components/ui/Labels";
import { CtaButton } from "@/components/consult/CtaButton";

gsap.registerPlugin(ScrollTrigger);

const TITLE = "Unlimited Sculptured Drywall Designs";

// CJ (Dec 2026): show the designs themselves, not a list of design types.
// One wall of real rooms, in the order below; nothing is grouped or labelled
// by type on the page.
const ORDER: PhotoGroup[] = ["sculptured", "tray", "medallions", "track", "raised", "arches"];
const designs: Photo[] = ORDER.flatMap((g) => photosByGroup(g));

function Design({ photo, onOpen }: { photo: Photo; onOpen: () => void }) {
  return (
    <figure className="w-[72vw] shrink-0 snap-center sm:w-[44vw] lg:w-[min(31dvh,24vw)]">
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left"
        aria-label={`Open photo: ${photo.caption}`}
      >
        <div className="print transition-transform duration-700 ease-[var(--ease-arch)] group-hover:-translate-y-1.5">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 639px) 72vw, (max-width: 1023px) 44vw, 31vh"
            className="h-auto w-full"
          />
        </div>
      </button>
      <figcaption className="mt-3 lg:line-clamp-1">
        <ProjectCaption caption={photo.caption} className="text-muted" />
      </figcaption>
    </figure>
  );
}

function Intro({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <h2 id="collection-title" className="display text-[clamp(2.9rem,5.2vw,5.4rem)] leading-[0.94]">
        Unlimited Sculptured
        <br />
        Drywall Designs
      </h2>
      <p className="mt-6 max-w-[34ch] text-[clamp(17px,1.3vw,19px)] leading-relaxed text-muted">
        Each design is drawn on paper first and then built in drywall. These are some of the ones
        we’ve built, and every photo is a real Ashton room.
      </p>
    </div>
  );
}

export function CeilingCollection() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current;
      const s = section.current;
      if (!t || !s) return;
      const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: s,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id="ceilings"
      data-nav-theme="light"
      aria-labelledby="collection-title"
      className="plaster-surface relative overflow-hidden lg:h-[100dvh]"
    >
      <div className="blueprint-grid blueprint-grid-faint pointer-events-none absolute inset-0" aria-hidden="true" />

      <Intro className="relative px-[var(--gutter)] pb-10 pt-[clamp(96px,14vw,160px)] lg:hidden" />

      <div
        ref={track}
        className="collection-track relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-[clamp(72px,10vw,120px)] [scrollbar-width:none] lg:h-full lg:snap-none lg:items-center lg:gap-[4vw] lg:overflow-visible lg:pb-14 lg:pt-[calc(var(--nav-h)+16px)]"
      >
        <Intro className="hidden w-[34vw] shrink-0 flex-col justify-end self-end pb-6 lg:flex" />
        {/* small screens: one row to swipe. large: two rows that pan with the scroll */}
        <div className="flex shrink-0 gap-5 lg:grid lg:grid-flow-col lg:grid-rows-2 lg:gap-x-[2.4vw] lg:gap-y-[clamp(14px,2.6dvh,28px)]">
          {designs.map((p, i) => (
            <Design key={p.id} photo={p} onOpen={() => setIndex(i)} />
          ))}
        </div>
        <div className="flex w-[80vw] shrink-0 snap-center flex-col justify-end self-end pb-6 sm:w-[60vw] lg:w-[34vw]">
          <p className="display text-[clamp(2.8rem,4.6vw,4.8rem)] leading-[0.95]">Seen one you like?</p>
          <p className="mt-5 max-w-[32ch] text-[17px] leading-relaxed text-muted">
            Every design is adapted to the room, the house and the light. It starts with a conversation.
          </p>
          <div className="mt-8">
            <CtaButton />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-7 hidden h-px bg-line lg:block" aria-hidden="true">
        <div ref={bar} className="h-[2px] origin-left scale-x-0 bg-red" />
      </div>

      {index !== null && (
        <GalleryModal title={TITLE} photos={designs} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
      )}
    </section>
  );
}
