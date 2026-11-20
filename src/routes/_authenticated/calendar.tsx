import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { addDays, addMonths, addWeeks, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameMonth, isToday, startOfMonth, startOfWeek } from "date-fns";
import { CalendarPlus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useBonner } from "@/lib/bonner/store";
import { EVENT_CATEGORIES, type BonnerEvent } from "@/lib/bonner/types";
import { categoryBg, CategoryDot } from "@/components/bonner/badges";
import { EventRow, fmtTime } from "@/components/bonner/cards";
import { EventFormDialog } from "@/components/bonner/EventFormDialog";
import { EventDetailDialog } from "@/components/bonner/EventDetailDialog";

export const Route = createFileRoute("/_authenticated/calendar")({
  head: () => ({
    meta: [
      { title: "Shared Calendar — BonnerConnect" },
      { name: "description", content: "Shared Bonner calendar: service, class meetings, Summits, and deadlines." },
      { property: "og:title", content: "Shared Calendar — BonnerConnect" },
      { property: "og:description", content: "Shared Bonner calendar: service, class meetings, Summits, and deadlines." },
    ],
  }),
  component: CalendarPage,
});

type View = "month" | "week" | "list";
const key = (d: Date) => format(d, "yyyy-MM-dd");

function CalendarPage() {
  const { events } = useBonner();
  const [view, setView] = useState<View>("month");
  const [cursor, setCursor] = useState(new Date());
  const [selected, setSelected] = useState(key(new Date()));
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<BonnerEvent | null>(null);
  const [viewing, setViewing] = useState<BonnerEvent | null>(null);

  const byDay = useMemo(() => {
    const m = new Map<string, BonnerEvent[]>();
    [...events].sort((a, b) => a.startTime.localeCompare(b.startTime)).forEach((e) => m.set(e.date, [...(m.get(e.date) ?? []), e]));
    return m;
  }, [events]);

  const days =
    view === "week"
      ? eachDayOfInterval({ start: startOfWeek(cursor), end: endOfWeek(cursor) })
      : eachDayOfInterval({ start: startOfWeek(startOfMonth(cursor)), end: endOfWeek(endOfMonth(cursor)) });
  const step = (n: number) => setCursor((c) => (view === "week" ? addWeeks(c, n) : addMonths(c, n)));
  const upcoming = events.filter((e) => e.date >= key(new Date())).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
  const title = view === "week" ? `${format(days[0]!, "MMM d")} – ${format(days[6]!, "MMM d, yyyy")}` : format(cursor, "MMMM yyyy");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-primary">Calendar</h1>
        <Button className="rounded-full" onClick={() => setFormOpen(true)}><CalendarPlus /> Add Event</Button>
      </div>
      <Tabs value={view} onValueChange={(v) => setView(v as View)}>
        <TabsList className="grid w-full grid-cols-3 rounded-full">
          <TabsTrigger value="month" className="rounded-full">Month</TabsTrigger>
          <TabsTrigger value="week" className="rounded-full">Week</TabsTrigger>
          <TabsTrigger value="list" className="rounded-full">Upcoming</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {EVENT_CATEGORIES.map((c) => <span key={c} className="flex items-center gap-1"><CategoryDot category={c} />{c}</span>)}
      </div>

      {view === "list" ? (
        <div className="space-y-3">
          {upcoming.map((e) => <EventRow key={e.id} event={e} onClick={() => setViewing(e)} />)}
          {!upcoming.length && <p className="text-center text-sm text-muted-foreground">No upcoming events.</p>}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={() => step(-1)} aria-label="Previous"><ChevronLeft /></Button>
            <button className="font-display text-lg font-semibold" onClick={() => { setCursor(new Date()); setSelected(key(new Date())); }}>{title}</button>
            <Button variant="ghost" size="icon" onClick={() => step(1)} aria-label="Next"><ChevronRight /></Button>
          </div>

          {view === "month" ? (
            <div className="rounded-2xl border border-border bg-card p-2 shadow-card">
              <div className="grid grid-cols-7 text-center text-[11px] font-semibold uppercase text-muted-foreground">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="py-1">{d}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((d) => {
                  const k = key(d);
                  const evs = byDay.get(k) ?? [];
                  return (
                    <button
                      key={k}
                      onClick={() => setSelected(k)}
                      className={cn(
                        "flex min-h-14 flex-col items-center gap-1 rounded-xl p-1 text-sm md:min-h-24 md:items-stretch",
                        !isSameMonth(d, cursor) && "opacity-40",
                        selected === k ? "bg-primary-soft ring-2 ring-primary" : "hover:bg-muted",
                      )}
                    >
                      <span className={cn("grid h-7 w-7 place-items-center self-center rounded-full md:self-start", isToday(d) && "bg-accent font-bold text-accent-foreground")}>{format(d, "d")}</span>
                      <div className="flex flex-wrap justify-center gap-0.5 md:hidden">
                        {evs.slice(0, 3).map((e) => <CategoryDot key={e.id} category={e.category} className="h-1.5 w-1.5" />)}
                      </div>
                      <div className="hidden space-y-0.5 md:block">
                        {evs.slice(0, 2).map((e) => <div key={e.id} className={cn("truncate rounded px-1 text-left text-[10px] font-medium text-primary-foreground", categoryBg[e.category])}>{e.title}</div>)}
                        {evs.length > 2 && <div className="text-[10px] text-muted-foreground">+{evs.length - 2} more</div>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {days.map((d) => {
                const k = key(d);
                const evs = byDay.get(k) ?? [];
                return (
                  <div key={k} className={cn("rounded-2xl border border-border bg-card p-3 shadow-card", isToday(d) && "ring-2 ring-accent")}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold">{format(d, "EEEE, MMM d")}</span>
                      <button className="text-xs font-medium text-primary" onClick={() => { setSelected(k); setFormOpen(true); }}>+ Add</button>
                    </div>
                    {evs.length ? (
                      <div className="space-y-1.5">
                        {evs.map((e) => (
                          <button key={e.id} onClick={() => setViewing(e)} className="flex w-full items-center gap-2 rounded-lg bg-muted px-2 py-1.5 text-left text-sm">
                            <CategoryDot category={e.category} />
                            <span className="w-16 shrink-0 text-xs text-muted-foreground">{fmtTime(e.startTime)}</span>
                            <span className="truncate font-medium">{e.title}</span>
                          </button>
                        ))}
                      </div>
                    ) : <p className="text-xs text-muted-foreground">No events</p>}
                  </div>
                );
              })}
            </div>
          )}

          {view === "month" && (
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">{format(addDays(new Date(selected + "T00:00"), 0), "EEEE, MMMM d")}</h2>
                <button className="text-sm font-medium text-primary" onClick={() => setFormOpen(true)}>+ Add on this day</button>
              </div>
              {(byDay.get(selected) ?? []).map((e) => <EventRow key={e.id} event={e} showDate={false} onClick={() => setViewing(e)} />)}
              {!(byDay.get(selected) ?? []).length && <p className="text-sm text-muted-foreground">Nothing scheduled.</p>}
            </section>
          )}
        </>
      )}

      <EventFormDialog open={formOpen || !!editing} event={editing} defaultDate={selected} onOpenChange={(o) => { if (!o) { setFormOpen(false); setEditing(null); } }} />
      <EventDetailDialog event={viewing} onClose={() => setViewing(null)} onEdit={(e) => { setViewing(null); setEditing(e); }} />
    </div>
  );
}
