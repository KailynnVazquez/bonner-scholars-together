// Domain types. When auth is added, Scholar.id maps to the authenticated user id.
export type Scholar = { id: string; name: string; classYear: string; initials: string };

export const TASK_STATUSES = [
  "Pending Acceptance",
  "Accepted",
  "Declined",
  "In Progress",
  "Submitted for Review",
  "Completed",
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const PROOF_TYPES = ["file", "link", "picture"] as const;
export type ProofType = (typeof PROOF_TYPES)[number];

export type Proof = { type: ProofType; value: string; fileName?: string; note?: string; submittedAt: string };

export type Task = {
  id: string;
  title: string;
  description: string;
  instructions: string;
  assignerId: string;
  assigneeId: string;
  dateAssigned: string; // yyyy-MM-dd
  deadline: string; // yyyy-MM-dd
  proofType: ProofType;
  status: TaskStatus;
  proof?: Proof;
  reviewNote?: string | undefined;
};

export const EVENT_CATEGORIES = [
  "Community Service",
  "Bonner Class Meeting",
  "Summit",
  "Service Hour Deadline",
  "Team Meeting",
  "Other",
] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export type BonnerEvent = {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  date: string; // yyyy-MM-dd
  startTime: string; // HH:mm
  endTime: string;
  location: string;
  creatorId: string;
};
