"use client";
import { useEffect, useRef } from "react";
import { HL } from "./kernel";
import { barge } from "./figures/barge";
import { carton } from "./figures/carton";
import { cuts } from "./figures/cuts";
import { layers } from "./figures/layers";
import { loop } from "./figures/loop";
import { loupe } from "./figures/loupe";
import { printer } from "./figures/printer";
import { rig } from "./figures/rig";

const FIGURES = { carton, cuts, layers, printer, rig, loupe, barge, loop };

/**
 * Mounts a Hairline figure. It plays its own tour until a pointer arrives.
 * `onRead` gets the name of what the figure is showing; keep it stable, such as
 * a state setter, or the figure mounts again.
 */
export default function Hairline({
  figure,
  onRead,
}: {
  figure: string;
  onRead?: (name: string) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const { name, means, range, tour, mount } =
    FIGURES[figure as keyof typeof FIGURES];

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    HL.inject(document);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, el);
    const read = {
      set textContent(name: string) {
        onRead?.(name);
      },
    };
    const handle = mount({ stage: el, svg, read }, range[1]);
    const lap = HL.tour(el, tour);
    return () => {
      lap.stop();
      handle.destroy();
      svg.remove();
    };
  }, [mount, range, tour, onRead]);

  return (
    <div
      ref={stage}
      data-hairline={name}
      role="img"
      aria-label={means}
      className="aspect-5/4 [--hairline-plate:var(--background)]"
    />
  );
}
