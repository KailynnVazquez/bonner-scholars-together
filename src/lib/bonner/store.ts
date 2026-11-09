import { useSyncExternalStore } from "react";
import { format } from "date-fns";
import { buildDemoEvents, buildDemoTasks, SCHOLARS } from "./demo-data";
import type { BonnerEvent, Proof, Task, TaskStatus } from "./types";

// Local persistence layer. Swap this module's internals for a backend later;
// components only use the hooks/actions exported here.
const KEY = "bonnerconnect:v1";

type State = { currentUserId: string; tasks: Task[]; events: BonnerEvent[] };

const seed = (): State => ({ currentUserId: "s1", tasks: buildDemoTasks(), events: buildDemoEvents() });

const serverState = seed();
let state: State = serverState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? (JSON.parse(raw) as State) : seed();
    if (!raw) persist();
  } catch {
    state = seed();
  }
}
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full */
  }
}
function set(next: Partial<State>) {
  state = { ...state, ...next };
  persist();
  listeners.forEach((l) => l());
}

export function useBonner() {
  return useSyncExternalStore(
    (l) => {
      load();
      listeners.add(l);
      l();
      return () => listeners.delete(l);
    },
    () => {
      load();
      return state;
    },
    () => serverState,
  );
}

export const scholarName = (id: string) => SCHOLARS.find((s) => s.id === id)?.name ?? "Unknown";
export const getScholar = (id: string) => SCHOLARS.find((s) => s.id === id);
const uid = () => Math.random().toString(36).slice(2, 10);
const today = () => format(new Date(), "yyyy-MM-dd");

export const actions = {
  setCurrentUser: (id: string) => set({ currentUserId: id }),
  resetDemo: () => set({ ...seed(), currentUserId: state.currentUserId }),
  createTask: (t: Omit<Task, "id" | "status" | "dateAssigned" | "assignerId">) =>
    set({
      tasks: [
        { ...t, id: uid(), status: "Pending Acceptance", dateAssigned: today(), assignerId: state.currentUserId },
        ...state.tasks,
      ],
    }),
  setTaskStatus: (id: string, status: TaskStatus, extra: Partial<Task> = {}) =>
    set({ tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...extra, status } : t)) }),
  submitProof: (id: string, proof: Omit<Proof, "submittedAt">) =>
    actions.setTaskStatus(id, "Submitted for Review", { proof: { ...proof, submittedAt: today() } }),
  deleteTask: (id: string) => set({ tasks: state.tasks.filter((t) => t.id !== id) }),
  saveEvent: (e: Omit<BonnerEvent, "id" | "creatorId"> & { id?: string }) => {
    if (e.id) {
      set({ events: state.events.map((x) => (x.id === e.id ? { ...x, ...e, id: x.id } : x)) });
    } else {
      set({ events: [...state.events, { ...e, id: uid(), creatorId: state.currentUserId }] });
    }
  },
  deleteEvent: (id: string) => set({ events: state.events.filter((e) => e.id !== id) }),
};
