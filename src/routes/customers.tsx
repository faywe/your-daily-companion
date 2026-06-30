import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, Phone } from "lucide-react";
import { customers, fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/customers")({
  head: () => ({
    meta: [
      { title: "Customers — POSpro" },
      { name: "description", content: "Manage customers and loyalty." },
    ],
  }),
  component: CustomersPage,
});

const tierStyle: Record<string, string> = {
  vip: "bg-primary/10 text-primary",
  regular: "bg-sky-50 text-sky-700",
  new: "bg-emerald-50 text-emerald-700",
};

function CustomersPage() {
  const totalSpent = customers.reduce((s, c) => s + c.spent, 0);

  return (
    <div className="min-h-screen bg-muted/40 pb-8">
      <ScreenHeader
        title="Customers"
        back="/profile"
        right={
          <button className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson">
            <Plus className="size-4" />
          </button>
        }
      />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Customers</h1>
        <p className="mt-1 text-sm text-muted-foreground">{customers.length} contacts · {fmt(totalSpent)} lifetime</p>
      </div>

      <div className="mt-5 px-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search by name or phone…"
            className="h-12 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2 px-5">
        {customers.map((c) => (
          <div key={c.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-primary text-xs font-bold text-white">
              {c.name.split(" ").map((s) => s[0]).join("").slice(0, 2)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-semibold">{c.name}</span>
                <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase ${tierStyle[c.tier]}`}>
                  {c.tier}
                </span>
              </div>
              <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <Phone className="size-3" /> {c.phone}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">{fmt(c.spent)}</div>
              <div className="text-[10px] text-muted-foreground">{c.visits} visits</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
