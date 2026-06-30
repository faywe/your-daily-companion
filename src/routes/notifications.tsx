import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, ShoppingBag, Sparkles, Users } from "lucide-react";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — POSpro" },
      { name: "description", content: "Alerts and activity." },
    ],
  }),
  component: NotificationsPage,
});

const items = [
  { icon: AlertTriangle, tint: "bg-warning/15 text-amber-700", title: "Choco Cookie running low", desc: "Only 4 left in stock — reorder suggested", time: "2m" },
  { icon: ShoppingBag, tint: "bg-success/10 text-success", title: "Large order paid", desc: "Maya Chen · $1,240.00 · Card", time: "24m" },
  { icon: Users, tint: "bg-sky-50 text-sky-700", title: "New VIP customer", desc: "Aiko Tanaka unlocked VIP tier", time: "1h" },
  { icon: Sparkles, tint: "bg-primary/10 text-primary", title: "Daily target hit early", desc: "You're 18% ahead of yesterday", time: "2h" },
  { icon: AlertTriangle, tint: "bg-destructive/10 text-destructive", title: "Refund issued", desc: "Order #INV-2387 · $5.80 · Card", time: "3h" },
];

function NotificationsPage() {
  return (
    <div className="min-h-screen bg-muted/40 pb-8">
      <ScreenHeader title="Notifications" back="/pos" right={<button className="text-[11px] font-semibold text-primary">Mark all read</button>} />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Today</h1>
        <p className="mt-1 text-sm text-muted-foreground">{items.length} new updates</p>
      </div>

      <div className="mt-5 space-y-2 px-5">
        {items.map((it, i) => (
          <div key={i} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${it.tint}`}>
              <it.icon className="size-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{it.title}</div>
              <div className="line-clamp-2 text-[11px] text-muted-foreground">{it.desc}</div>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">{it.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
