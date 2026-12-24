import Hairline from "@/components/hairline";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function OpenSourceSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <h2 className="text-xl font-bold">Open Source</h2>
      <p className="text-muted-foreground leading-relaxed text-pretty">
        {DATA.openSource.intro}
      </p>
      <div className="border rounded-xl bg-background overflow-hidden">
        {/* the negative margins trim the empty space around the drawing */}
        <div className="mx-auto max-w-sm overflow-hidden">
          <div className="my-[-6%]">
            <Hairline figure="carton" />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 border-t px-4 py-3 sm:px-6">
          <p className="min-w-0 text-sm">
            <span className="block text-xs text-muted-foreground">Latest</span>
            <span className="block truncate font-medium">
              {DATA.openSource.packages[0].name}
            </span>
          </p>
          <Button
            asChild
            size="sm"
            variant="gradient"
            className="group shrink-0 gap-1.5 rounded-lg"
          >
            <Link href="/open-source">
              See my packages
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
