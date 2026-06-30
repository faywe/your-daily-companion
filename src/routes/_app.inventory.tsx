import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, AlertTriangle, Search } from "lucide-react";
import { products, categories, fmt, lowStock } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/_app/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — POSpro" },
      { name: "description", content: "Stock levels and product inventory." },
    ],
  }),
  component: Inventory,
});

function Inventory() {
  const totalValue = products.reduce((s, p) => s + p.cost * p.stock, 0);

  return (
    <div>
      <ScreenHeader
        title="Inventory"
        right={
          <Link to="/inventory/add" className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson">
            <Plus className="size-4" />
          </Link>
        }
      />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Stock</h1>
        <p className="mt-1 text-sm text-muted-foreground">{products.length} SKUs · {fmt(totalValue)} on hand</p>
      </div>

      {lowStock.length > 0 && (
        <div className="mt-5 px-5">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-warning/20">
              <AlertTriangle className="size-5" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold">Low stock alert</div>
              <div className="truncate text-[11px] text-muted-foreground">
                {lowStock.length} items below safety threshold
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-5 px-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search inventory…"
            className="h-12 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2 px-5">
        {products.map((p) => {
          const low = p.stock <= 10;
          const cat = categories.find((c) => c.id === p.category);
          return (
            <div key={p.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
              <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl ${p.tint}`}>{p.emoji}</div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{p.name}</div>
                <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                  <span>{p.sku}</span>·<span>{cat?.name}</span>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-bold ${low ? "text-destructive" : ""}`}>{p.stock}</div>
                <div className="text-[10px] text-muted-foreground">{fmt(p.price)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
