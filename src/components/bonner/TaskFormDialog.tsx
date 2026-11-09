import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SCHOLARS } from "@/lib/bonner/demo-data";
import { actions, useBonner } from "@/lib/bonner/store";
import type { ProofType } from "@/lib/bonner/types";

export function TaskFormDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { currentUserId } = useBonner();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [deadline, setDeadline] = useState("");
  const [proofType, setProofType] = useState<ProofType>("link");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !assigneeId || !deadline) {
      toast.error("Add a title, a scholar, and a deadline.");
      return;
    }
    actions.createTask({ title: title.trim(), description, instructions, assigneeId, deadline, proofType });
    toast.success("Task sent — waiting for them to accept.");
    setTitle(""); setDescription(""); setInstructions(""); setAssigneeId(""); setDeadline(""); setProofType("link");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Assign a task</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="t-title">Task title</Label>
            <Input id="t-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Design Summit flyer" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="t-desc">Description</Label>
            <Textarea id="t-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="t-ins">Instructions</Label>
            <Textarea id="t-ins" value={instructions} onChange={(e) => setInstructions(e.target.value)} rows={3} placeholder="How should this be completed?" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Assign to</Label>
              <Select value={assigneeId} onValueChange={setAssigneeId}>
                <SelectTrigger><SelectValue placeholder="Choose a scholar" /></SelectTrigger>
                <SelectContent>
                  {SCHOLARS.filter((s) => s.id !== currentUserId).map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name} ’{s.classYear.slice(2)}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="t-dl">Deadline</Label>
              <Input id="t-dl" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Proof of completion</Label>
            <Select value={proofType} onValueChange={(v) => setProofType(v as ProofType)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="file">File upload</SelectItem>
                <SelectItem value="link">Link</SelectItem>
                <SelectItem value="picture">Picture</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full rounded-full" size="lg">Send task</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
