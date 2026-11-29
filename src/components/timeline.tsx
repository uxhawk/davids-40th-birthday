import {
  Cake,
  Car,
  Luggage,
  Palette,
  PlaneLanding,
  ShoppingBag,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";

const ICONS = {
  arrive: PlaneLanding,
  art: Palette,
  drive: Car,
  explore: ShoppingBag,
  surf: Waves,
  birthday: Cake,
  dinner: Utensils,
  depart: Luggage,
} satisfies Record<string, LucideIcon>;

export type TimelineIcon = keyof typeof ICONS;

export type TimelineDay = {
  // Calendar date as YYYY-MM-DD.
  date: string;
  title: string;
  detail: string;
  icon: TimelineIcon;
  // Marks the main event with a brighter circle.
  highlight?: boolean;
};

const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" });
const monthDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

// Vertical day-by-day itinerary: an outlined icon in a circle for each day,
// joined by a line.
export function Timeline({ days }: { days: TimelineDay[] }) {
  return (
    <ol className="mt-4">
      {days.map((day, i) => {
        const Icon = ICONS[day.icon];
        const date = new Date(`${day.date}T00:00:00Z`);
        const last = i === days.length - 1;
        return (
          <li key={day.date} className="relative flex gap-4 pb-6 last:pb-0">
            {!last && <span className="absolute left-[1.3125rem] top-11 bottom-0 w-0.5 bg-haze" aria-hidden />}
            <span
              className={`relative flex size-11 shrink-0 items-center justify-center rounded-full border-2 bg-night ${
                day.highlight ? "border-gold text-gold" : "border-teal text-teal"
              }`}
              aria-hidden
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mute">
                <time dateTime={day.date}>
                  {weekday.format(date)} · {monthDay.format(date)}
                </time>
              </p>
              <h4 className={`display mt-0.5 text-lg ${day.highlight ? "text-gold" : "text-cream"}`}>{day.title}</h4>
              <p className="mt-0.5 text-sm leading-relaxed text-cream/90">{day.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
