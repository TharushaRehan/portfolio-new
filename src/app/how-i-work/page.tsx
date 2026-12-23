import Hairline from "@/components/hairline";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How I Work",
  description:
    "How I take software from plan to maintenance, and where AI tools fit in at each step.",
};

export default function HowIWorkPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <BlurFade delay={0.04}>
        <header className="flex flex-col gap-4">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Home
          </Link>
          <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
            How I Work
          </h1>
          <p className="text-muted-foreground md:text-lg text-pretty">
            {DATA.howIWork.intro}
          </p>
        </header>
      </BlurFade>
      <ol className="flex flex-col gap-14">
        {DATA.howIWork.steps.map((step, index) => (
          <li key={step.phase}>
            <BlurFade
              delay={index === 0 ? 0.08 : 0}
              inView
              className="grid gap-6 sm:grid-cols-2 sm:gap-8 sm:items-center"
            >
              <div className="border rounded-xl bg-background overflow-hidden">
                <Hairline figure={step.figure} />
              </div>
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <div className="flex flex-col gap-1">
                  <p className="font-medium tabular-nums">
                    {index + 1}. {step.phase}
                  </p>
                  <h2 className="text-xl font-bold text-foreground">
                    {step.title}
                  </h2>
                </div>
                <p className="text-pretty">{step.description}</p>
                <ul className="list-disc pl-4 flex flex-col gap-1 marker:text-border">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="border-t pt-3 text-pretty">
                  <span className="font-medium text-foreground">With AI: </span>
                  {step.ai}
                </p>
              </div>
            </BlurFade>
          </li>
        ))}
      </ol>
    </main>
  );
}
