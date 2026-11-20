import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { CalendarPlus, CheckCircle2, Hourglass, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBonner, getScholar } from "@/lib/bonner/store";
import { TaskCard, EventRow } from "@/components/bonner/cards";
import { TaskFormDialog } from "@/components/bonner/TaskFormDialog";
import { TaskDetailDialog } from "@/components/bonner/TaskDetailDialog";
import { EventFormDialog } from "@/components/bonner/EventFormDialog";
import { EventDetailDialog } from "@/components/bonner/EventDetailDialog";
import type { BonnerEvent } from "@/lib/bonner/types";

export const Route = createFileRoute("/_authenticated/")({
  head: () => ({
    meta: [
      { title: "BonnerConnect — Home" },
      { name: "description", content: "Your Spelman Bonner Scholar hub: tasks, deadlines, and upcoming Bonner events." },
      { property: "og:title", content: "BonnerConnect — Home" },
      { property: "og:description", content: "Your Spelman Bonner Scholar hub: tasks, deadlines, and upcoming Bonner events." },
    ],
  }),
  component: Home,
});

function Home() {
  const { tasks, events, currentUserId } = useBonner();
  const [assignOpen, setAssignOpen] = useState(false);
  const [eventOpen, setEventOpen] = useState(false);
  const [openTaskId, setOpenTaskId] = useState<string | null>(null);
  const [viewEvent, setViewEvent] = useState<BonnerEvent | null>(null);
  const [editEvent, setEditEvent] = useState<BonnerEvent | null>(null);
  const me = getScholar(currentUserId);
  const today = format(new Date(), "yyyy-MM-dd");

  const mine = tasks.filter((t) => t.assigneeId === currentUserId);
  const pending = mine.filter((t) => !["Completed", "Declined"].includes(t.status));
  const completed = tasks.filter((t) => t.status === "Completed" && (t.assigneeId === currentUserId || t.assignerId === currentUserId));
  const upcomingDeadlines = useMemo(() => [...pending].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 3), [pending]);
  const nextEvents = useMemo(
    () => events.filter((e) => e.date >= today).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime)).slice(0, 3),
    [events, today],
  );
  const openTask = tasks.find((t) => t.id === openTaskId) ?? null;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-hero p-6 text-primary-foreground shadow-card">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/30 blur-2xl" />
        <p className="text-sm opacity-80">{format(new Date(), "EEEE, MMMM d")}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">Welcome back, {me?.name.split(" ")[0]} ✨</h1>
        <p className="mt-1 text-sm opacity-85">Here’s what’s on your Bonner plate.</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button variant="secondary" className="rounded-full" onClick={() => setAssignOpen(true)}><Plus /> Assign Task</Button>
          <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setEventOpen(true)}><CalendarPlus /> Add Event</Button>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link to="/tasks" className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <Hourglass className="h-5 w-5 text-accent-foreground" />
          <div className="mt-2 font-display text-3xl font-semibold text-primary">{pending.length}</div>
          <div className="text-sm text-muted-foreground">Pending tasks</div>
        </Link>
        <Link to="/tasks" className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <div className="mt-2 font-display text-3xl font-semibold text-primary">{completed.length}</div>
          <div className="text-sm text-muted-foreground">Completed tasks</div>
        </Link>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3">
          <div className="flex items-center justify-between"><h2 className="font-display text-xl font-semibold">Upcoming deadlines</h2><Link to="/tasks" className="text-sm font-medium text-primary">See all</Link></div>
          {upcomingDeadlines.length ? upcomingDeadlines.map((t) => <TaskCard key={t.id} task={t} perspective="to" onClick={() => setOpenTaskId(t.id)} />) : <Empty text="No open tasks — you’re all caught up!" />}
        </section>
        <section className="space-y-3">
          <div className="flex items-center justify-between"><h2 className="font-display text-xl font-semibold">Next Bonner events</h2><Link to="/calendar" className="text-sm font-medium text-primary">Calendar</Link></div>
          {nextEvents.length ? nextEvents.map((e) => <EventRow key={e.id} event={e} onClick={() => setViewEvent(e)} />) : <Empty text="No upcoming events." />}
        </section>
      </div>

      <TaskFormDialog open={assignOpen} onOpenChange={setAssignOpen} />
      <TaskDetailDialog task={openTask} onClose={() => setOpenTaskId(null)} />
      <EventFormDialog open={eventOpen || !!editEvent} event={editEvent} onOpenChange={(o) => { if (!o) { setEventOpen(false); setEditEvent(null); } }} />
      <EventDetailDialog event={viewEvent} onClose={() => setViewEvent(null)} onEdit={(e) => { setViewEvent(null); setEditEvent(e); }} />
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">{text}</div>;
}
