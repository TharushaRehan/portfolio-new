import { Icons } from "@/components/icons";
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Open Source",
  description: DATA.openSource.intro,
};

export default function OpenSourcePage() {
  return (
    <main className="min-h-dvh flex flex-col gap-10 relative">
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
            Open Source
          </h1>
          <p className="text-muted-foreground md:text-lg text-pretty">
            {DATA.openSource.intro}
          </p>
        </header>
      </BlurFade>
      <ul className="flex flex-col gap-6">
        {DATA.openSource.packages.map((pkg, index) => (
          <li key={pkg.name}>
            <BlurFade
              delay={index === 0 ? 0.08 : 0}
              inView
              className="border rounded-xl bg-background overflow-hidden"
            >
              <div className="flex flex-col gap-3 p-4 text-sm text-muted-foreground sm:p-6">
                <h2 className="text-xl font-bold text-foreground">
                  {pkg.name}
                </h2>
                <p className="text-pretty">{pkg.description}</p>
                <ul className="list-disc pl-4 flex flex-col gap-1 marker:text-border">
                  {pkg.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-6">
                <code className="rounded-md bg-muted px-2.5 py-1.5 font-mono text-xs">
                  {pkg.install}
                </code>
                <div className="flex gap-2">
                  <Button asChild size="sm" variant="outline" className="gap-1.5">
                    <a href={pkg.source} target="_blank" rel="noopener noreferrer">
                      <Icons.github className="size-3.5" aria-hidden />
                      Source
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="gap-1.5">
                    <a href={pkg.npm} target="_blank" rel="noopener noreferrer">
                      <Icons.npm className="size-3.5" aria-hidden />
                      npm
                    </a>
                  </Button>
                </div>
              </div>
            </BlurFade>
          </li>
        ))}
      </ul>
    </main>
  );
}
