import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { actions, getScholar, useBonner } from "@/lib/bonner/store";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — BonnerConnect" },
      { name: "description", content: "Your Bonner Scholar profile." },
      { property: "og:title", content: "Profile — BonnerConnect" },
      { property: "og:description", content: "Your Bonner Scholar profile." },
    ],
  }),
  component: Profile,
});

function Profile() {
  const { currentUserId } = useBonner();
  const me = getScholar(currentUserId);
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-semibold text-primary">Profile</h1>
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-hero font-display text-xl font-semibold text-primary-foreground">{me?.initials}</div>
        <div>
          <div className="text-lg font-semibold">{me?.name}</div>
          <div className="text-sm text-muted-foreground">Bonner Scholar · Class of {me?.classYear}</div>
        </div>
      </div>
      <p className="rounded-2xl bg-gold-soft p-4 text-sm">Accounts, service-hour tracking, and notifications are coming soon. For now, use the “As” menu at the top to switch between demo scholars.</p>
      <Button variant="outline" className="rounded-full" onClick={() => { if (confirm("Reset all tasks and events to the demo data?")) { actions.resetDemo(); toast.success("Demo data restored"); } }}>Reset demo data</Button>
    </div>
  );
}
