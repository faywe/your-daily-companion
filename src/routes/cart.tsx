import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, Trash2, UserPlus, Tag, ShoppingBag } from "lucide-react";
import { useCart, cart, cartTotals } from "@/lib/cart-store";
import { customers, fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";
import { ClientOnly } from "@/components/pos/client-only";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — POSpro" },
      { name: "description", content: "Review the current order before checkout." },
    ],
  }),
  component: Cart,
});

function CartInner() {
  const state = useCart();
  const nav = useNavigate();
  const t = cartTotals(state);
  const customer = customers.find((c) => c.id === state.customerId);

  if (state.items.length === 0) return <Empty />;

  return (
    <div className="flex min-h-screen flex-col bg-muted/40 pb-32">
      <ScreenHeader
        title="Current order"
        subtitle="#A-2412"
        back="/pos"
        right={
          <button onClick={() => cart.clear()} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-destructive">
            <Trash2 className="size-4" />
          </button>
        }
      />

      <div className="mt-2 px-5">
        <button className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-dashed border-border bg-card p-3.5 text-left">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <UserPlus className="size-4" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{customer ? customer.name : "Add customer"}</div>
            <div className="text-[11px] text-muted-foreground">
              {customer ? `${customer.phone} · ${customer.visits} visits` : "Track loyalty and history"}
            </div>
          </div>
          <span className="text-[11px] font-semibold text-primary">{customer ? "Change" : "Add"}</span>
        </button>
      </div>

      <div className="mt-4 space-y-2 px-5">
        {state.items.map((i) => (
          <div key={i.product.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-soft">
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl ${i.product.tint}`}>
              {i.product.emoji}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{i.product.name}</div>
              <div className="text-[11px] text-muted-foreground">{fmt(i.product.price)} ea</div>
              <div className="mt-1.5 flex items-center gap-2">
                <button
                  onClick={() => cart.setQty(i.product.id, i.qty - 1)}
                  className="grid h-7 w-7 place-items-center rounded-full border border-border bg-background"
                >
                  <Minus className="size-3" />
                </button>
                <span className="w-6 text-center text-sm font-bold">{i.qty}</span>
                <button
                  onClick={() => cart.setQty(i.product.id, i.qty + 1)}
                  className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson"
                >
                  <Plus className="size-3" />
                </button>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">{fmt(i.qty * i.product.price)}</div>
              <button onClick={() => cart.remove(i.product.id)} className="mt-1 text-[10px] font-semibold text-muted-foreground">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Discount / tax */}
      <div className="mt-5 px-5">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Tag className="size-4 text-primary" /> Promotions
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
            {[0, 5, 10, 15, 20].map((p) => (
              <button
                key={p}
                onClick={() => cart.setDiscount(p)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                  state.discountPct === p ? "bg-foreground text-background" : "border border-border bg-background text-muted-foreground"
                }`}
              >
                {p === 0 ? "No discount" : `${p}% off`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-5 px-5">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
          <Row label="Subtotal" value={fmt(t.subtotal)} />
          <Row label={`Discount (${state.discountPct}%)`} value={`-${fmt(t.discount)}`} />
          <Row label={`Tax (${state.taxPct}%)`} value={fmt(t.tax)} />
          <div className="my-3 h-px bg-border" />
          <div className="flex items-end justify-between">
            <span className="text-sm font-semibold">Total</span>
            <span className="font-serif text-3xl">{fmt(t.total)}</span>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] border-t border-border bg-card/95 px-5 py-3 backdrop-blur">
        <button
          onClick={() => nav({ to: "/checkout" })}
          className="flex h-13 h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson active:scale-[0.98]"
        >
          Continue to checkout · {fmt(t.total)}
        </button>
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

function Empty() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <ScreenHeader title="Cart" back="/pos" />
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-3xl bg-card shadow-soft">
          <ShoppingBag className="size-9 text-muted-foreground" />
        </div>
        <h2 className="mt-5 font-serif text-2xl">Your cart is empty</h2>
        <p className="mt-1 text-sm text-muted-foreground">Add a product to start a new order.</p>
        <Link
          to="/pos"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gradient-primary px-5 text-sm font-semibold text-white shadow-crimson"
        >
          Browse products
        </Link>
      </div>
    </div>
  );
}


function Cart() {
  return <ClientOnly fallback={<div className="min-h-screen bg-muted/40" />}><CartInner /></ClientOnly>;
}
