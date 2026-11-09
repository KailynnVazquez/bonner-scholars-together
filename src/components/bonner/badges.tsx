import { cn } from "@/lib/utils";
import type { EventCategory, Task, TaskStatus } from "@/lib/bonner/types";
import { daysLabel, deadlineState } from "@/lib/bonner/deadlines";
import { AlertTriangle, Clock } from "lucide-react";

const statusStyle: Record<TaskStatus, string> = {
  "Pending Acceptance": "bg-gold-soft text-accent-foreground",
  Accepted: "bg-primary-soft text-primary",
  Declined: "bg-muted text-muted-foreground line-through",
  "In Progress": "bg-secondary text-secondary-foreground",
  "Submitted for Review": "bg-warning-soft text-accent-foreground",
  Completed: "bg-success-soft text-success",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", statusStyle[status])}>
      {status}
    </span>
  );
}

export function DeadlineChip({ task }: { task: Task }) {
  const st = deadlineState(task);
  if (st === "done") return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
        st === "overdue" && "bg-destructive-soft text-destructive",
        st === "soon" && "bg-warning-soft text-accent-foreground",
        st === "ok" && "bg-muted text-muted-foreground",
      )}
    >
      {st === "overdue" ? <AlertTriangle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
      {daysLabel(task)}
    </span>
  );
}

export const categoryBg: Record<EventCategory, string> = {
  "Community Service": "bg-cat-service",
  "Bonner Class Meeting": "bg-cat-class",
  Summit: "bg-cat-summit",
  "Service Hour Deadline": "bg-cat-deadline",
  "Team Meeting": "bg-cat-team",
  Other: "bg-cat-other",
};
export const categoryBorder: Record<EventCategory, string> = {
  "Community Service": "border-l-cat-service",
  "Bonner Class Meeting": "border-l-cat-class",
  Summit: "border-l-cat-summit",
  "Service Hour Deadline": "border-l-cat-deadline",
  "Team Meeting": "border-l-cat-team",
  Other: "border-l-cat-other",
};

export function CategoryDot({ category, className }: { category: EventCategory; className?: string }) {
  return <span className={cn("inline-block h-2.5 w-2.5 shrink-0 rounded-full", categoryBg[category], className)} />;
}
