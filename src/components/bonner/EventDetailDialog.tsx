import { format, parseISO } from "date-fns";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { actions, scholarName } from "@/lib/bonner/store";
import type { BonnerEvent } from "@/lib/bonner/types";
import { CategoryDot } from "./badges";
import { fmtTime } from "./cards";

export function EventDetailDialog({ event, onClose, onEdit }: { event: BonnerEvent | null; onClose: () => void; onEdit: (e: BonnerEvent) => void }) {
  if (!event) return null;
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="rounded-2xl">
        <DialogHeader><DialogTitle className="font-display text-2xl">{event.title}</DialogTitle></DialogHeader>
        <div className="flex items-center gap-2 text-sm font-medium"><CategoryDot category={event.category} />{event.category}</div>
        <dl className="space-y-2 rounded-xl bg-muted p-3 text-sm">
          <div><dt className="text-xs text-muted-foreground">When</dt><dd className="font-medium">{format(parseISO(event.date), "EEEE, MMMM d")} · {fmtTime(event.startTime)}–{fmtTime(event.endTime)}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Where</dt><dd className="font-medium">{event.location || "—"}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Added by</dt><dd className="font-medium">{scholarName(event.creatorId)}</dd></div>
        </dl>
        {event.description && <p className="text-sm text-muted-foreground">{event.description}</p>}
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="rounded-full text-destructive" onClick={() => { if (confirm("Delete this event?")) { actions.deleteEvent(event.id); toast.success("Event deleted"); onClose(); } }}>Delete</Button>
          <Button className="rounded-full" onClick={() => onEdit(event)}>Edit</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
