import { format, parseISO } from "date-fns";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { deadlineState } from "@/lib/bonner/deadlines";
import { scholarName } from "@/lib/bonner/store";
import type { BonnerEvent, Task } from "@/lib/bonner/types";
import { categoryBorder, CategoryDot, DeadlineChip, StatusBadge } from "./badges";

export const fmtTime = (t: string) => format(parseISO(`2000-01-01T${t}`), "h:mm a");

export function TaskCard({ task, perspective, onClick }: { task: Task; perspective: "to" | "from"; onClick: () => void }) {
  const st = deadlineState(task);
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-2xl border border-border bg-card p-4 text-left shadow-card transition hover:-translate-y-0.5",
        st === "overdue" && "border-destructive/50 ring-1 ring-destructive/20",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug">{task.title}</h3>
        <StatusBadge status={task.status} />
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{task.description}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {perspective === "to" ? "From " : "To "}
          <span className="font-medium text-foreground">{scholarName(perspective === "to" ? task.assignerId : task.assigneeId)}</span>
          {" · "}
          {format(parseISO(task.deadline), "MMM d")}
        </span>
        <DeadlineChip task={task} />
      </div>
    </button>
  );
}

export function EventRow({ event, onClick, showDate = true }: { event: BonnerEvent; onClick?: () => void; showDate?: boolean }) {
  const date = parseISO(event.date);
  return (
    <button onClick={onClick} className={cn("flex w-full gap-3 rounded-2xl border border-l-4 border-border bg-card p-3 text-left shadow-card", categoryBorder[event.category])}>
      {showDate && (
        <div className="w-12 shrink-0 text-center">
          <div className="text-[11px] font-semibold uppercase text-muted-foreground">{format(date, "MMM")}</div>
          <div className="font-display text-2xl font-semibold leading-none text-primary">{format(date, "d")}</div>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="font-semibold leading-snug">{event.title}</div>
        <div className="mt-0.5 text-xs text-muted-foreground">
          {format(date, "EEE")} · {fmtTime(event.startTime)}–{fmtTime(event.endTime)}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><CategoryDot category={event.category} />{event.category}</span>
          {event.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>}
        </div>
      </div>
    </button>
  );
}
