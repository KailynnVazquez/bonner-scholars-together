import { useState } from "react";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { actions, scholarName, useBonner } from "@/lib/bonner/store";
import type { Task } from "@/lib/bonner/types";
import { DeadlineChip, StatusBadge } from "./badges";

const proofLabel = { file: "File upload", link: "Link", picture: "Picture" };

export function TaskDetailDialog({ task, onClose }: { task: Task | null; onClose: () => void }) {
  const { currentUserId } = useBonner();
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [file, setFile] = useState<{ name: string; data: string } | null>(null);

  if (!task) return null;
  const isAssignee = task.assigneeId === currentUserId;
  const isAssigner = task.assignerId === currentUserId;
  const fmt = (d: string) => format(parseISO(d), "EEE, MMM d, yyyy");

  function onFile(f: File | undefined) {
    if (!f) return;
    // Keep small images previewable; larger files store name only (demo storage).
    if (task!.proofType === "picture" && f.size < 800_000) {
      const r = new FileReader();
      r.onload = () => setFile({ name: f.name, data: String(r.result) });
      r.readAsDataURL(f);
    } else setFile({ name: f.name, data: "" });
  }

  function submitProof() {
    if (task!.proofType === "link") {
      if (!/^https?:\/\//.test(link)) { toast.error("Enter a valid link starting with http(s)://"); return; }
      actions.submitProof(task!.id, { type: "link", value: link, note });
    } else {
      if (!file) { toast.error("Choose a file to upload."); return; }
      actions.submitProof(task!.id, { type: task!.proofType, value: file.data, fileName: file.name, note });
    }
    toast.success("Submitted for review!");
    setLink(""); setNote(""); setFile(null);
    onClose();
  }

  const act = (fn: () => void, msg: string) => () => { fn(); toast.success(msg); onClose(); };

  return (
    <Dialog open={!!task} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{task.title}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={task.status} />
          <DeadlineChip task={task} />
        </div>
        <dl className="grid grid-cols-2 gap-3 rounded-xl bg-muted p-3 text-sm">
          <div><dt className="text-xs text-muted-foreground">Assigned by</dt><dd className="font-medium">{scholarName(task.assignerId)}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Assigned to</dt><dd className="font-medium">{scholarName(task.assigneeId)}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Date assigned</dt><dd className="font-medium">{fmt(task.dateAssigned)}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Deadline</dt><dd className="font-medium">{fmt(task.deadline)}</dd></div>
          <div className="col-span-2"><dt className="text-xs text-muted-foreground">Proof required</dt><dd className="font-medium">{proofLabel[task.proofType]}</dd></div>
        </dl>
        {task.description && <section><h4 className="text-sm font-semibold">Description</h4><p className="text-sm text-muted-foreground">{task.description}</p></section>}
        {task.instructions && <section><h4 className="text-sm font-semibold">Instructions</h4><p className="whitespace-pre-wrap text-sm text-muted-foreground">{task.instructions}</p></section>}

        {task.proof && (
          <section className="space-y-2 rounded-xl border border-border p-3">
            <h4 className="text-sm font-semibold">Submitted proof</h4>
            {task.proof.type === "link" ? (
              <a href={task.proof.value} target="_blank" rel="noreferrer" className="break-all text-sm text-primary underline">{task.proof.value}</a>
            ) : task.proof.value ? (
              <img src={task.proof.value} alt={task.proof.fileName} className="max-h-48 rounded-lg" />
            ) : (
              <p className="text-sm">📎 {task.proof.fileName}</p>
            )}
            {task.proof.note && <p className="text-sm text-muted-foreground">“{task.proof.note}”</p>}
          </section>
        )}
        {task.reviewNote && <p className="rounded-xl bg-warning-soft p-3 text-sm">Reviewer note: {task.reviewNote}</p>}

        {/* Assignee actions */}
        {isAssignee && task.status === "Pending Acceptance" && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="rounded-full" onClick={act(() => actions.setTaskStatus(task.id, "Declined"), "Task declined")}>Decline</Button>
            <Button className="rounded-full" onClick={act(() => actions.setTaskStatus(task.id, "Accepted"), "Task accepted")}>Accept</Button>
          </div>
        )}
        {isAssignee && task.status === "Accepted" && (
          <Button className="w-full rounded-full" onClick={act(() => actions.setTaskStatus(task.id, "In Progress"), "Marked in progress")}>Start working</Button>
        )}
        {isAssignee && (task.status === "Accepted" || task.status === "In Progress") && (
          <section className="space-y-3 rounded-xl border border-dashed border-primary/40 p-3">
            <h4 className="text-sm font-semibold">Submit proof of completion</h4>
            {task.proofType === "link" ? (
              <Input placeholder="https://…" value={link} onChange={(e) => setLink(e.target.value)} />
            ) : (
              <Input type="file" accept={task.proofType === "picture" ? "image/*" : undefined} onChange={(e) => onFile(e.target.files?.[0])} />
            )}
            <div className="space-y-1.5"><Label htmlFor="p-note">Note (optional)</Label><Textarea id="p-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></div>
            <Button className="w-full rounded-full" onClick={submitProof}>Submit for review</Button>
          </section>
        )}

        {/* Assigner actions */}
        {isAssigner && task.status === "Submitted for Review" && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="rounded-full" onClick={act(() => actions.setTaskStatus(task.id, "In Progress", { reviewNote: "Needs a few changes — please resubmit." }), "Sent back for changes")}>Request changes</Button>
            <Button className="rounded-full" onClick={act(() => actions.setTaskStatus(task.id, "Completed", { reviewNote: undefined }), "Marked completed 🎉")}>Mark completed</Button>
          </div>
        )}
        {isAssigner && task.status !== "Completed" && (
          <Button variant="ghost" className="w-full text-destructive" onClick={act(() => actions.deleteTask(task.id), "Task deleted")}>Delete task</Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
