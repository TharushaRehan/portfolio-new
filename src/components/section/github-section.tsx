import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

const PROFILE = DATA.contact.social.GitHub.url;
/** GitHub's own greens, from no contributions to the most. */
const LEVELS = [
  "bg-muted",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];
/** Phones only have room for the latest weeks. */
const MOBILE_WEEKS = 26;

type Day = { date: string; level: number; label: string };

/**
 * Reads the public calendar GitHub shows on a profile, once a day, so no token
 * is needed. Returns null if GitHub is down or its markup changes.
 */
async function getContributions() {
  try {
    const res = await fetch(
      `https://github.com/users/${PROFILE.split("/").pop()}/contributions`,
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) return null;
    const html = await res.text();

    const total = html.match(
      /([\d,]+)\s+contributions?\s+in the last year/,
    )?.[1];
    const labels = new Map(
      [...html.matchAll(/<tool-tip[^>]* for="([^"]+)"[^>]*>([^<]*)/g)].map(
        ([, id, label]) => [id, label.trim()],
      ),
    );
    const days: Day[] = [...html.matchAll(/<td[^>]*data-date[^>]*>/g)]
      .map(([cell]) => {
        const attr = (name: string) =>
          cell.match(new RegExp(` ${name}="([^"]*)"`))?.[1] ?? "";
        return {
          date: attr("data-date"),
          level: Number(attr("data-level")),
          label: labels.get(attr("id")) ?? "",
        };
      })
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!total || !days.length) return null;

    // the calendar starts on a Sunday, so every seven days make a column
    const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, i) =>
      days.slice(i * 7, i * 7 + 7),
    );
    return { total, weeks };
  } catch {
    return null;
  }
}

const month = (day: Day) =>
  new Date(day.date).toLocaleString("en", { month: "short", timeZone: "UTC" });

export default async function GithubSection({ delay }: { delay: number }) {
  const data = await getContributions();
  if (!data) return null;
  const { total, weeks } = data;

  return (
    <section id="github">
      <BlurFade delay={delay} className="flex flex-col gap-y-4">
        <h2 className="text-xl font-bold">GitHub Activity</h2>
        <div className="border rounded-xl bg-background p-4 sm:p-6 flex flex-col gap-4">
          <div
            role="img"
            aria-label={`${total} GitHub contributions in the last year`}
            className="grid grid-flow-col auto-cols-fr gap-0.75"
          >
            {weeks.map((week, i) => {
              const starts = !i || month(week[0]) !== month(weeks[i - 1][0]);
              return (
                <div
                  key={week[0].date}
                  className={cn(
                    "min-w-0 flex-col gap-0.75",
                    i < weeks.length - MOBILE_WEEKS ? "hidden sm:flex" : "flex",
                  )}
                >
                  <span className="h-4 whitespace-nowrap text-[10px] leading-none text-muted-foreground">
                    {starts && i < weeks.length - 2 && month(week[0])}
                  </span>
                  {week.map((day) => (
                    <span
                      key={day.date}
                      title={day.label}
                      className={cn(
                        "aspect-square rounded-[2px]",
                        LEVELS[day.level],
                      )}
                    />
                  ))}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-4 text-sm">
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground tabular-nums">
                {total}
              </span>{" "}
              contributions in the last year
            </p>
            <a
              href={PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-1 font-medium"
            >
              View GitHub
              <ArrowUpRight
                className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
