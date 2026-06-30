import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { revenueByDay, bestSellers, fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({
    meta: [
      { title: "Reports — POSpro" },
      { name: "description", content: "Sales reports and analytics." },
    ],
  }),
  component: Reports,
});

function Reports() {
  const [range, setRange] = useState("This week");
  const max = Math.max(...revenueByDay.map((d) => d.sales));
  const total = revenueByDay.reduce((s, d) => s + d.sales, 0);

  return (
    <div>
      <ScreenHeader
        title="Reports"
        right={
          <button className="flex h-10 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold">
            {range} <ChevronDown className="size-3.5" />
          </button>
        }
      />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Sales overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">{fmt(total)} this week</p>
      </div>

      {/* Chart */}
      <div className="mt-5 px-5">
        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Revenue</div>
              <div className="font-serif text-3xl">{fmt(total)}</div>
              <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-success">
                <ArrowUpRight className="size-3.5" /> +24% vs last week
              </div>
            </div>
            <div className="flex gap-2">
              {["Sales", "Orders"].map((t, i) => (
                <button
                  key={t}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${i === 0 ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid h-40 grid-cols-7 items-end gap-3">
            {revenueByDay.map((d) => {
              const h = (d.sales / max) * 100;
              const tHit = d.sales >= d.target;
              return (
                <div key={d.day} className="flex flex-col items-center gap-1.5">
                  <div className="relative flex h-full w-full items-end">
                    <div
                      className={`w-full rounded-t-lg ${tHit ? "bg-gradient-primary shadow-crimson" : "bg-muted"}`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tiles */}
      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        <Tile label="Orders" value="142" delta="+18%" />
        <Tile label="Avg ticket" value="$87.90" delta="+6%" />
        <Tile label="New customers" value="24" delta="+12%" />
        <Tile label="Refunds" value="2" delta="-1%" down />
      </div>

      <div className="mt-6 px-5">
        <h3 className="text-sm font-semibold">Top products</h3>
        <div className="mt-3 space-y-2">
          {bestSellers.map((p, i) => {
            const sold = [48, 42, 36, 31, 27][i] ?? 20;
            return (
              <div key={p.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xl ${p.tint}`}>{p.emoji}</div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{p.name}</div>
                  <div className="text-[11px] text-muted-foreground">Rank #{i + 1} · {sold} sold</div>
                </div>
                <div className="text-right text-sm font-bold">{fmt(p.price * sold)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Tile({ label, value, delta, down }: { label: string; value: string; delta: string; down?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 text-lg font-bold">{value}</div>
      <div className={`text-[11px] ${down ? "text-destructive" : "text-success"}`}>{delta}</div>
    </div>
  );
}
