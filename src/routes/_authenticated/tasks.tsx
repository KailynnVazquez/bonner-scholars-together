import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { differenceInCalendarDays, parseISO } from "date-fns";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useBonner } from "@/lib/bonner/store";
import { deadlineState } from "@/lib/bonner/deadlines";
import { TASK_STATUSES } from "@/lib/bonner/types";
import { TaskCard } from "@/components/bonner/cards";
import { TaskFormDialog } from "@/components/bonner/TaskFormDialog";
import { TaskDetailDialog } from "@/components/bonner/TaskDetailDialog";

export const Route = createFileRoute("/_authenticated/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks — BonnerConnect" },
      { name: "description", content: "Assign, accept, and complete Bonner Scholar tasks." },
      { property: "og:title", content: "Tasks — BonnerConnect" },
      { property: "og:description", content: "Assign, accept, and complete Bonner Scholar tasks." },
    ],
  }),
  component: TasksPage,
});

type Tab = "to" | "from" | "done";
type DeadlineFilter = "all" | "overdue" | "week" | "later";

function TasksPage() {
  const { tasks, currentUserId } = useBonner();
  const [tab, setTab] = useState<Tab>("to");
  const [status, setStatus] = useState("all");
  const [dl, setDl] = useState<DeadlineFilter>("all");
  const [assignOpen, setAssignOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const list = useMemo(() => {
    const now = new Date();
    return tasks
      .filter((t) => {
        if (tab === "to") return t.assigneeId === currentUserId && t.status !== "Completed";
        if (tab === "from") return t.assignerId === currentUserId && t.status !== "Completed";
        return t.status === "Completed" && (t.assigneeId === currentUserId || t.assignerId === currentUserId);
      })
      .filter((t) => status === "all" || t.status === status)
      .filter((t) => {
        if (dl === "all") return true;
        const days = differenceInCalendarDays(parseISO(t.deadline), now);
        if (dl === "overdue") return deadlineState(t) === "overdue";
        if (dl === "week") return days >= 0 && days <= 7;
        return days > 7;
      })
      .sort((a, b) => a.deadline.localeCompare(b.deadline));
  }, [tasks, tab, status, dl, currentUserId]);

  const openTask = tasks.find((t) => t.id === openId) ?? null;
  const count = (t: Tab) =>
    tasks.filter((x) =>
      t === "to" ? x.assigneeId === currentUserId && x.status !== "Completed"
      : t === "from" ? x.assignerId === currentUserId && x.status !== "Completed"
      : x.status === "Completed" && (x.assigneeId === currentUserId || x.assignerId === currentUserId),
    ).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-primary">Tasks</h1>
        <Button className="rounded-full" onClick={() => setAssignOpen(true)}><Plus /> Assign Task</Button>
      </div>
      <Tabs value={tab} onValueChange={(v) => { setTab(v as Tab); setStatus("all"); }}>
        <TabsList className="grid h-auto w-full grid-cols-3 rounded-full p-1">
          <TabsTrigger value="to" className="rounded-full text-xs sm:text-sm">Assigned to me ({count("to")})</TabsTrigger>
          <TabsTrigger value="from" className="rounded-full text-xs sm:text-sm">I assigned ({count("from")})</TabsTrigger>
          <TabsTrigger value="done" className="rounded-full text-xs sm:text-sm">Completed ({count("done")})</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="grid grid-cols-2 gap-2">
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="rounded-full bg-card" aria-label="Filter by status"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {TASK_STATUSES.filter((s) => (tab === "done") === (s === "Completed")).map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={dl} onValueChange={(v) => setDl(v as DeadlineFilter)}>
          <SelectTrigger className="rounded-full bg-card" aria-label="Filter by deadline"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any deadline</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
            <SelectItem value="week">Due within 7 days</SelectItem>
            <SelectItem value="later">Due later</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((t) => <TaskCard key={t.id} task={t} perspective={tab === "from" || (tab === "done" && t.assignerId === currentUserId) ? "from" : "to"} onClick={() => setOpenId(t.id)} />)}
      </div>
      {!list.length && <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">No tasks match these filters.</div>}
      <TaskFormDialog open={assignOpen} onOpenChange={setAssignOpen} />
      <TaskDetailDialog task={openTask} onClose={() => setOpenId(null)} />
    </div>
  );
}
