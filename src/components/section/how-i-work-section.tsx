"use client";
import Hairline from "@/components/hairline";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function HowIWorkSection() {
  // the station the cart is at; "rest" is the cart going back round to the start
  const [station, setStation] = useState("");
  const { steps } = DATA.howIWork;
  const name = station === "rest" ? "maintain" : station;
  // before it starts, the cart waits at the first station
  const active = steps.find((s) => s.phase.toLowerCase() === name) ?? steps[0];

  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <h2 className="text-xl font-bold">How I Work</h2>
      <p className="text-muted-foreground leading-relaxed text-pretty">
        {DATA.howIWork.intro}
      </p>
      <div className="border rounded-xl bg-background overflow-hidden">
        {/* the negative margins trim the empty space around the drawing */}
        <div className="mx-auto max-w-md overflow-hidden">
          <div className="-mt-[13%] -mb-[12%]">
            <Hairline figure="loop" onRead={setStation} />
          </div>
        </div>
        <ol className="grid grid-cols-7 gap-1.5 px-4 pb-4 sm:px-6 sm:pb-5">
          {steps.map((step) => (
            <li
              key={step.phase}
              className={cn(
                "border-t-2 pt-2 text-center text-xs font-medium text-muted-foreground transition-colors duration-300",
                step === active && "border-foreground text-foreground"
              )}
            >
              <span className="sr-only sm:not-sr-only">{step.phase}</span>
            </li>
          ))}
        </ol>
        <div className="flex items-center justify-between gap-4 border-t px-4 py-3 sm:px-6">
          <p className="text-sm">
            <span className="block font-medium sm:hidden">{active.phase}</span>
            <span className="text-xs text-muted-foreground sm:text-sm">{active.title}</span>
          </p>
          <Button
            asChild
            size="sm"
            className="group shrink-0 gap-1.5 rounded-lg bg-background hover:bg-background bg-linear-to-b from-primary/70 to-primary hover:from-primary/85"
          >
            <Link href="/how-i-work">
              See how I work
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
