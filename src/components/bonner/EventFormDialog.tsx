import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { actions } from "@/lib/bonner/store";
import { EVENT_CATEGORIES, type BonnerEvent, type EventCategory } from "@/lib/bonner/types";
import { CategoryDot } from "./badges";

type Draft = Omit<BonnerEvent, "id" | "creatorId"> & { id?: string };
const empty = (date = ""): Draft => ({ title: "", description: "", category: "Community Service", date, startTime: "", endTime: "", location: "" });

export function EventFormDialog({ open, onOpenChange, event, defaultDate }: { open: boolean; onOpenChange: (o: boolean) => void; event?: BonnerEvent | null; defaultDate?: string }) {
  const [d, setD] = useState<Draft>(empty());
  useEffect(() => {
    if (open) setD(event ? { ...event } : empty(defaultDate));
  }, [open, event, defaultDate]);
  const up = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!d.title.trim() || !d.date || !d.startTime || !d.endTime) return toast.error("Add a title, date, and times.");
    if (d.endTime < d.startTime) return toast.error("End time must be after start time.");
    actions.saveEvent({ ...d, title: d.title.trim() });
    toast.success(d.id ? "Event updated" : "Event added to the shared calendar");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader><DialogTitle className="font-display text-2xl">{d.id ? "Edit event" : "Add event"}</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5"><Label htmlFor="e-title">Event title</Label><Input id="e-title" value={d.title} onChange={(e) => up("title", e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="e-desc">Description</Label><Textarea id="e-desc" rows={2} value={d.description} onChange={(e) => up("description", e.target.value)} /></div>
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={d.category} onValueChange={(v) => up("category", v as EventCategory)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {EVENT_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}><span className="flex items-center gap-2"><CategoryDot category={c} />{c}</span></SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-3 space-y-1.5 sm:col-span-1"><Label htmlFor="e-date">Date</Label><Input id="e-date" type="date" value={d.date} onChange={(e) => up("date", e.target.value)} /></div>
            <div className="col-span-3/2 space-y-1.5"><Label htmlFor="e-st">Start</Label><Input id="e-st" type="time" value={d.startTime} onChange={(e) => up("startTime", e.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="e-et">End</Label><Input id="e-et" type="time" value={d.endTime} onChange={(e) => up("endTime", e.target.value)} /></div>
          </div>
          <div className="space-y-1.5"><Label htmlFor="e-loc">Location</Label><Input id="e-loc" value={d.location} onChange={(e) => up("location", e.target.value)} /></div>
          <Button type="submit" size="lg" className="w-full rounded-full">{d.id ? "Save changes" : "Add to calendar"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
