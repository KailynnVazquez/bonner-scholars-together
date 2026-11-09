import { differenceInCalendarDays, parseISO } from "date-fns";
import type { Task } from "./types";

export type DeadlineState = "overdue" | "soon" | "ok" | "done";

/** Overdue = past deadline and not completed/declined. Soon = due within 3 days. */
export function deadlineState(task: Task, now = new Date()): DeadlineState {
  if (task.status === "Completed" || task.status === "Declined") return "done";
  const days = differenceInCalendarDays(parseISO(task.deadline), now);
  if (days < 0) return "overdue";
  if (days <= 3) return "soon";
  return "ok";
}

export function daysLabel(task: Task, now = new Date()) {
  const days = differenceInCalendarDays(parseISO(task.deadline), now);
  if (days < 0) return `${-days}d overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days}d`;
}
