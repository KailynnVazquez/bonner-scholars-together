import { describe, expect, it } from "vitest";
import { deadlineState } from "./deadlines";
import type { Task } from "./types";

const base: Task = { id: "x", title: "", description: "", instructions: "", assignerId: "a", assigneeId: "b", dateAssigned: "2026-11-01", deadline: "2026-11-10", proofType: "link", status: "Accepted" };
const now = new Date(2026, 10, 9);

describe("deadlineState", () => {
  it("marks past deadlines overdue", () => expect(deadlineState({ ...base, deadline: "2026-11-08" }, now)).toBe("overdue"));
  it("marks deadlines within 3 days as soon", () => expect(deadlineState({ ...base, deadline: "2026-11-12" }, now)).toBe("soon"));
  it("is ok beyond 3 days", () => expect(deadlineState({ ...base, deadline: "2026-11-13" }, now)).toBe("ok"));
  it("completed tasks are never overdue", () => expect(deadlineState({ ...base, deadline: "2026-11-01", status: "Completed" }, now)).toBe("done"));
});
