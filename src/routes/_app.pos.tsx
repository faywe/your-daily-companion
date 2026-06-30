import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bell, Search, ScanLine, ArrowUpRight, ArrowDownRight, Plus, AlertTriangle,
  RefreshCw, ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { products, categories, revenueByDay, bestSellers, lowStock, fmt, orders } from "@/lib/pos-data";
import { cart } from "@/lib/cart-store";

export const Route = createFileRoute("/_app/pos")({
  head: () => ({
    meta: [
      { title: "POS — POSpro" },
      { name: "description", content: "Run sales, view today's revenue, and browse products." },
    ],
  }),
  component: PosTab,
});

function PosTab() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const filtered = products.filter(
    (p) => (cat === "all" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      {/* Header */}
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 pt-12">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-white shadow-crimson">
            SK
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">Downtown flagship</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Shift active · Lina, Marco
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <RefreshCw className="size-4 text-muted-foreground" />
          </button>
          <Link to="/notifications" className="relative grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <Bell className="size-4 text-muted-foreground" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
          </Link>
        </div>
      </header>

      {/* Hero revenue card */}
      <section className="mt-5 px-5">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-5 text-white shadow-crimson">
          <div className="absolute inset-0 bg-gradient-glow" />
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-widest text-white/70">Today's sales</div>
              <div className="mt-1 font-serif text-5xl tracking-tight">
                $12,480<span className="font-sans text-base">.50</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs text-white/90">
                <ArrowUpRight className="size-3.5" /> +18.2% vs yesterday
              </div>
            </div>
            <Link to="/reports" className="shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">
              Reports
            </Link>
          </div>
          <Bars data={revenueByDay} />
          <div className="relative z-10 mt-3 grid grid-cols-3 gap-3 border-t border-white/15 pt-3 text-xs">
            <div><div className="text-white/70">Orders</div><div className="font-semibold">142</div></div>
            <div><div className="text-white/70">Avg ticket</div><div className="font-semibold">$87.90</div></div>
            <div><div className="text-white/70">Refunds</div><div className="font-semibold">2</div></div>
          </div>
        </div>
      </section>

      {/* KPI quick stats */}
      <section className="mt-4 grid grid-cols-2 gap-3 px-5">
        <Stat label="Income" value="$5,210" delta="+12%" up />
        <Stat label="Expense" value="$1,840" delta="-4%" up={false} />
      </section>

      {/* Search */}
      <section className="mt-5 px-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, SKU, barcode…"
              className="h-12 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
          <button className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-white shadow-crimson">
            <ScanLine className="size-5" />
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-4">
        <div className="flex gap-2 overflow-x-auto px-5 no-scrollbar">
          {categories.map((c) => {
            const active = cat === c.id;
            const Icon = c.Icon;
            return (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground"
                }`}
              >
                <Icon className="size-3.5" />
                {c.name}
                <span className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] ${active ? "bg-white/15" : "bg-muted"}`}>
                  {c.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product grid */}
      <section className="mt-4 grid grid-cols-2 gap-3 px-5">
        {filtered.map((p) => (
          <article key={p.id} className="rounded-2xl border border-border bg-card p-3 shadow-soft">
            <div className={`flex h-20 w-full items-center justify-center rounded-xl text-4xl ${p.tint}`}>{p.emoji}</div>
            <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
              <span>{categories.find((c) => c.id === p.category)?.name}</span>
              {p.stock <= 10 && <span className="font-semibold text-destructive">Low</span>}
            </div>
            <div className="mt-0.5 line-clamp-1 text-sm font-semibold">{p.name}</div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-sm font-bold">{fmt(p.price)}</span>
              <button
                onClick={() => cart.add(p)}
                className="grid h-8 w-8 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson active:scale-90"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Best sellers */}
      <section className="mt-6 px-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Best sellers today</h3>
          <a className="text-[11px] font-semibold text-primary">See all</a>
        </div>
        <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar">
          {bestSellers.map((p, i) => (
            <div key={p.id} className="w-40 shrink-0 rounded-2xl border border-border bg-card p-3 shadow-soft">
              <div className="flex items-center justify-between text-[10px] uppercase text-muted-foreground">
                <span>#{i + 1}</span>
                <span className="text-success">+24%</span>
              </div>
              <div className={`mt-1 grid h-14 w-full place-items-center rounded-xl text-2xl ${p.tint}`}>{p.emoji}</div>
              <div className="mt-2 line-clamp-1 text-sm font-semibold">{p.name}</div>
              <div className="text-[11px] text-muted-foreground">{fmt(p.price)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Low stock alert */}
      <section className="mt-6 px-5">
        <Link to="/inventory" className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-warning/20 text-warning-foreground">
            <AlertTriangle className="size-5" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{lowStock.length} items low on stock</div>
            <div className="truncate text-[11px] text-muted-foreground">{lowStock.map((p) => p.name).join(" · ")}</div>
          </div>
          <ChevronRight className="size-4 text-muted-foreground" />
        </Link>
      </section>

      {/* Recent transactions */}
      <section className="mt-6 px-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Recent transactions</h3>
          <Link to="/orders" className="text-[11px] font-semibold text-primary">See all</Link>
        </div>
        <div className="mt-3 space-y-2">
          {orders.slice(0, 4).map((o) => (
            <div key={o.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted text-xs font-bold">
                {o.customer.split(" ").map((s) => s[0]).join("").slice(0, 2)}
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{o.customer}</div>
                <div className="font-mono text-[10px] text-muted-foreground">{o.id} · {o.time}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold">{fmt(o.amount)}</div>
                <span
                  className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${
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
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, delta, up }: { label: string; value: string; delta: string; up: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
        {up ? <ArrowUpRight className="size-3.5 text-success" /> : <ArrowDownRight className="size-3.5 text-destructive" />}
      </div>
      <div className="mt-1 text-lg font-bold">{value}</div>
      <div className={`text-[11px] ${up ? "text-success" : "text-destructive"}`}>{delta} this week</div>
    </div>
  );
}

function Bars({ data }: { data: { day: string; sales: number }[] }) {
  const max = Math.max(...data.map((d) => d.sales));
  return (
    <div className="relative z-10 mt-4 flex h-20 items-end gap-2">
      {data.map((d) => (
        <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
          <div className="flex w-full justify-center">
            <div
              className="w-3 rounded-full bg-white/80"
              style={{ height: `${(d.sales / max) * 60}px` }}
            />
          </div>
          <span className="text-[9px] text-white/60">{d.day}</span>
        </div>
      ))}
    </div>
  );
}
