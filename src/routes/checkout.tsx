import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Receipt, ChevronRight, ShieldCheck } from "lucide-react";
import { useCart, cartTotals } from "@/lib/cart-store";
import { customers, fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";
import { ClientOnly } from "@/components/pos/client-only";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — POSpro" },
      { name: "description", content: "Review and confirm the order." },
    ],
  }),
  component: Checkout,
});

function CheckoutInner() {
  const state = useCart();
  const t = cartTotals(state);
  const nav = useNavigate();
  const customer = customers.find((c) => c.id === state.customerId);

  return (
    <div className="flex min-h-screen flex-col bg-muted/40 pb-32">
      <ScreenHeader title="Checkout" subtitle="Step 1 of 3" back="/cart" />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Confirm order</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.count} items · {fmt(t.total)}</p>
      </div>

      {/* Progress */}
      <div className="mt-4 flex items-center gap-2 px-5">
        {["Review", "Payment", "Receipt"].map((s, i) => (
          <div key={s} className="flex flex-1 flex-col gap-1">
            <div className={`h-1 rounded-full ${i === 0 ? "bg-gradient-primary" : "bg-muted"}`} />
            <span className={`text-[10px] font-semibold ${i === 0 ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
          </div>
        ))}
      </div>

      {/* Items condensed */}
      <div className="mt-5 px-5">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Items</div>
          <div className="mt-2 space-y-2">
            {state.items.map((i) => (
              <div key={i.product.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-lg ${i.product.tint}`}>{i.product.emoji}</div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{i.product.name}</div>
                  <div className="text-[10px] text-muted-foreground">× {i.qty}</div>
                </div>
                <div className="text-sm font-semibold">{fmt(i.qty * i.product.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer */}
      <div className="mt-4 px-5">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Customer</div>
        <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted text-xs font-bold">
            {customer ? customer.name.split(" ").map((s) => s[0]).join("") : "WI"}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{customer?.name ?? "Walk-in customer"}</div>
            <div className="text-[11px] text-muted-foreground">{customer?.phone ?? "No loyalty attached"}</div>
          </div>
          <ChevronRight className="size-4 text-muted-foreground" />
        </div>
      </div>

      {/* Summary */}
      <div className="mt-4 px-5">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <Row label="Subtotal" value={fmt(t.subtotal)} />
          <Row label={`Discount (${state.discountPct}%)`} value={`-${fmt(t.discount)}`} />
          <Row label={`Tax (${state.taxPct}%)`} value={fmt(t.tax)} />
          <div className="my-3 h-px bg-border" />
          <div className="flex items-end justify-between">
            <span className="text-sm font-semibold">Total due</span>
            <span className="font-serif text-3xl">{fmt(t.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
        <ShieldCheck className="size-3.5 text-success" /> Secured by POSpro · End-to-end encrypted
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] border-t border-border bg-card/95 px-5 py-3 backdrop-blur">
        <div className="grid grid-cols-[1fr_2fr] gap-2">
          <Link to="/cart" className="grid h-12 place-items-center rounded-xl border border-border bg-background text-sm font-semibold">
            Edit cart
          </Link>
          <button
            onClick={() => nav({ to: "/payment" })}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson"
          >
            <Receipt className="size-4" /> Choose payment
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}


function Checkout() {
  return <ClientOnly fallback={<div className="min-h-screen bg-muted/40" />}><CheckoutInner /></ClientOnly>;
}
