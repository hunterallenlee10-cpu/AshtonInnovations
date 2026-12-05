"use client";

import { useEffect, useRef, useState } from "react";
import { useNear } from "@/lib/useNear";
import { Confirm } from "@/components/ui/Confirm";
import manifest from "@/data/media-manifest.json";

type Clip = { width: number; height: number; duration: number };
const clips = (manifest.videos ?? {}) as Record<string, Clip>;

/*
  A real "watch the process" clip from CJ (scripts/process-media.mjs).
  Renders nothing until a clip has been processed into the manifest.
  - autoplay muted loop playsinline, preload="metadata", poster first
  - prefers-reduced-motion: the poster only, no video element
  - Save-Data or a 2G connection: no autoplay; native controls to play on demand
*/
export function ProcessClip({ id }: { id: string }) {
  const clip = clips[id];
  const root = useRef<HTMLElement>(null);
  const near = useNear(root, "600px");
  const [mode, setMode] = useState<"auto" | "manual" | "still">("auto");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType ?? ""));
    // Reading browser preferences after hydration (not during render) keeps SSR markup stable.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(reduce ? "still" : slow ? "manual" : "auto");
  }, []);

  if (!clip) return null;
  const poster = `/media/${id}-poster`;

  return (
    <figure ref={root}>
      <div className="print">
      {mode === "still" || !near ? (
        <picture>
          <source type="image/webp" srcSet={`${poster}.webp`} />
          <img src={`${poster}.jpg`} alt="" width={clip.width} height={clip.height} loading="lazy" decoding="async" className="h-auto w-full" />
        </picture>
      ) : (
        <video
          className="h-auto w-full"
          width={clip.width}
          height={clip.height}
          poster={`${poster}.jpg`}
          muted
          loop
          playsInline
          autoPlay={mode === "auto"}
          controls={mode === "manual"}
          preload="metadata"
          aria-label="Epoxy process clip"
        >
          <source src={`/media/${id}.webm`} type="video/webm" />
          <source src={`/media/${id}.mp4`} type="video/mp4" />
        </video>
      )}
      </div>
      <figcaption className="mt-3 text-plaster/60">
        <Confirm note="Caption to confirm with CJ once the clip is reviewed">What this clip shows</Confirm>
      </figcaption>
    </figure>
  );
}
