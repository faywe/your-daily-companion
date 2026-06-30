import { createFileRoute } from "@tanstack/react-router";
import { Search, Filter } from "lucide-react";
import { useState } from "react";
import { orders, fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/_app/orders")({
  head: () => ({
    meta: [
      { title: "Orders — POSpro" },
      { name: "description", content: "Order history and invoices." },
    ],
  }),
  component: Orders,
});

function Orders() {
  const [tab, setTab] = useState<"all" | "paid" | "due" | "refunded">("all");
  const filtered = tab === "all" ? orders : orders.filter((o) => o.status === tab);
  const total = orders.reduce((s, o) => s + o.amount, 0);

  return (
    <div>
      <ScreenHeader title="Orders" />
      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Today's orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {orders.length} orders · {fmt(total)} collected
        </p>
      </div>

      <div className="mt-5 px-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search by invoice, customer…"
              className="h-12 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-card">
            <Filter className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto px-5 no-scrollbar">
        {[
          { id: "all", label: "All", count: orders.length },
          { id: "paid", label: "Paid", count: orders.filter((o) => o.status === "paid").length },
          { id: "due", label: "Due", count: orders.filter((o) => o.status === "due").length },
          { id: "refunded", label: "Refund", count: orders.filter((o) => o.status === "refunded").length },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold ${
                active ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground"
              }`}
            >
              {t.label} · {t.count}
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 px-5">
        {filtered.map((o) => (
          <div key={o.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-muted text-xs font-bold">
              {o.customer.split(" ").map((s) => s[0]).join("").slice(0, 2)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-semibold">{o.customer}</span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                    o.status === "paid"
                      ? "bg-success/10 text-success"
                      : o.status === "due"
                        ? "bg-warning/20 text-amber-700"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {o.status}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                <span>{o.id}</span>·<span>{o.items} items</span>·<span>{o.time}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">{fmt(o.amount)}</div>
              <div className="text-[10px] uppercase text-muted-foreground">{o.method}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
