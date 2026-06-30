import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Mail, Printer, MessageCircle, Hexagon } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useCart, cart, cartTotals } from "@/lib/cart-store";
import { fmt } from "@/lib/pos-data";
import { ClientOnly } from "@/components/pos/client-only";

export const Route = createFileRoute("/receipt")({
  head: () => ({
    meta: [
      { title: "Receipt — POSpro" },
      { name: "description", content: "Payment receipt." },
    ],
  }),
  component: ReceiptPage,
});

function ReceiptPageInner() {
  const state = useCart();
  // freeze totals at first render so clearing the cart later doesn't zero the receipt
  const frozen = useMemo(() => ({ items: state.items, totals: cartTotals(state), discountPct: state.discountPct, taxPct: state.taxPct }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const nav = useNavigate();

  useEffect(() => {
    // clear cart shortly after payment so a fresh order starts cleanly when they go back
    const t = setTimeout(() => cart.clear(), 60_000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center bg-muted/40 px-5 pb-8 pt-12">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-success text-white shadow-elevated">
        <Check className="size-8" strokeWidth={3} />
      </div>
      <h1 className="mt-5 font-serif text-3xl tracking-tight">Payment received</h1>
      <p className="mt-1 text-sm text-muted-foreground">{fmt(frozen.totals.total)} · Order #A-2412</p>

      {/* Receipt card */}
      <div className="relative mt-6 w-full max-w-sm">
        <div className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-muted/40" />
        <div className="rounded-3xl border border-border bg-card p-5 shadow-elevated">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-white">
                <Hexagon className="size-4" strokeWidth={2} />
              </div>
              <div>
                <div className="text-sm font-bold">POSpro</div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Downtown</div>
              </div>
            </div>
            <div className="text-right text-[10px] text-muted-foreground">
              <div>Order #A-2412</div>
              <div>{new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</div>
            </div>
          </div>

          <div className="my-4 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Items</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-1.5 text-xs">
            {frozen.items.map((i) => (
              <div key={i.product.id} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3">
                <span className="truncate">{i.product.name}</span>
                <span className="font-mono text-muted-foreground">× {i.qty}</span>
                <span className="w-16 text-right font-semibold">{fmt(i.qty * i.product.price)}</span>
              </div>
            ))}
          </div>

          <div className="my-4 border-t border-dashed border-border" />
          <div className="space-y-1 text-xs">
            <Row label="Subtotal" value={fmt(frozen.totals.subtotal)} />
            <Row label={`Discount (${frozen.discountPct}%)`} value={`-${fmt(frozen.totals.discount)}`} />
            <Row label={`Tax (${frozen.taxPct}%)`} value={fmt(frozen.totals.tax)} />
          </div>
          <div className="my-3 border-t border-dashed border-border" />
          <div className="flex items-end justify-between">
            <span className="text-sm font-semibold">Total</span>
            <span className="font-serif text-3xl">{fmt(frozen.totals.total)}</span>
          </div>

          <div className="mt-4 rounded-xl bg-muted/60 p-3 text-center text-[10px] text-muted-foreground">
            Thank you for shopping with us · Track your loyalty at pospro.app
          </div>
        </div>
        <div className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-muted/40" />
      </div>

      <div className="mt-5 grid w-full max-w-sm grid-cols-3 gap-2">
        <ActionTile icon={Mail} label="Email" />
        <ActionTile icon={MessageCircle} label="SMS" />
        <ActionTile icon={Printer} label="Print" />
      </div>

      <div className="mt-auto grid w-full max-w-sm grid-cols-[1fr_1fr] gap-2 pt-6">
        <button
          onClick={() => {
            cart.clear();
            nav({ to: "/pos" });
          }}
          className="h-12 rounded-xl border border-border bg-card text-sm font-semibold"
        >
          New order
        </button>
        <button
          onClick={() => nav({ to: "/orders" })}
          className="h-12 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson"
        >
          View orders
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function ActionTile({ icon: Icon, label }: { icon: typeof Mail; label: string }) {
  return (
    <button className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card py-3 text-xs font-semibold shadow-soft">
      <Icon className="size-4 text-primary" /> {label}
    </button>
  );
}


function ReceiptPage() {
  return <ClientOnly fallback={<div className="min-h-screen bg-muted/40" />}><ReceiptPageInner /></ClientOnly>;
}
