import Hairline from "@/components/hairline";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

export default function OpenSourceSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <h2 className="text-xl font-bold">Open Source</h2>
      <p className="text-muted-foreground leading-relaxed text-pretty">
        I&apos;m working on my first npm packages. They&apos;ll be on my npm
        profile as soon as they&apos;re ready to use.
      </p>
      <div className="border rounded-xl bg-background overflow-hidden">
        {/* the negative margins trim the empty space around the drawing */}
        <div className="mx-auto max-w-sm overflow-hidden">
          <div className="my-[-6%]">
            <Hairline figure="printer" />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 border-t px-4 py-3 sm:px-6">
          <p className="text-sm text-muted-foreground">In the works</p>
          <Button
            asChild
            size="sm"
            variant="gradient"
            className="group shrink-0 gap-1.5 rounded-lg"
          >
            <a
              href={DATA.contact.social.npm.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View npm
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
