import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Banknote, CreditCard, QrCode, Smartphone, Check } from "lucide-react";
import { useState } from "react";
import { useCart, cartTotals } from "@/lib/cart-store";
import { fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";
import { ClientOnly } from "@/components/pos/client-only";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "Payment — POSpro" },
      { name: "description", content: "Select a payment method." },
    ],
  }),
  component: Payment,
});

const methods = [
  { id: "cash", label: "Cash", desc: "Open drawer · count change", icon: Banknote, tint: "bg-emerald-50 text-emerald-700" },
  { id: "card", label: "Card", desc: "Tap, chip or swipe", icon: CreditCard, tint: "bg-sky-50 text-sky-700" },
  { id: "wallet", label: "Digital wallet", desc: "Apple Pay · Google Pay", icon: Smartphone, tint: "bg-violet-50 text-violet-700" },
  { id: "qr", label: "QR / link", desc: "Scan to pay", icon: QrCode, tint: "bg-amber-50 text-amber-700" },
] as const;

function PaymentInner() {
  const state = useCart();
  const t = cartTotals(state);
  const nav = useNavigate();
  const [method, setMethod] = useState<typeof methods[number]["id"]>("card");
  const [tendered, setTendered] = useState<number>(Math.ceil(t.total));
  const change = Math.max(0, tendered - t.total);

  return (
    <div className="flex min-h-screen flex-col bg-muted/40 pb-32">
      <ScreenHeader title="Payment" subtitle="Step 2 of 3" back="/checkout" />

      <div className="px-5">
        <div className="rounded-3xl bg-gradient-primary p-5 text-white shadow-crimson">
          <div className="text-[11px] uppercase tracking-widest text-white/70">Total due</div>
          <div className="mt-1 font-serif text-5xl tracking-tight">{fmt(t.total)}</div>
          <div className="mt-1 text-xs text-white/80">{t.count} items · Order #A-2412</div>
        </div>
      </div>

      <div className="mt-5 space-y-3 px-5">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Payment method</div>
        {methods.map((m) => {
          const active = method === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card p-4 text-left shadow-soft transition ${
                active ? "border-primary ring-2 ring-primary/15" : "border-border"
              }`}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${m.tint}`}>
                <m.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">{m.label}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{m.desc}</span>
              </span>
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${active ? "bg-primary text-white" : "border border-border"}`}>
                {active && <Check className="size-3.5" />}
              </span>
            </button>
          );
        })}
      </div>

      {method === "cash" && (
        <div className="mt-5 px-5">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Cash tendered</div>
            <div className="mt-1 font-serif text-4xl">{fmt(tendered)}</div>
            <div className="mt-1 text-xs text-success">Change due {fmt(change)}</div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {[Math.ceil(t.total), 20, 50, 100].map((v, i) => (
                <button
                  key={i}
                  onClick={() => setTendered(v)}
                  className={`rounded-xl py-2 text-xs font-semibold ${tendered === v ? "bg-foreground text-background" : "border border-border bg-background"}`}
                >
                  {fmt(v)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] border-t border-border bg-card/95 px-5 py-3 backdrop-blur">
        <button
          onClick={() => nav({ to: "/receipt" })}
          className="flex h-13 h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson active:scale-[0.98]"
        >
          Charge {fmt(t.total)}
        </button>
      </div>
    </div>
  );
}


function Payment() {
  return <ClientOnly fallback={<div className="min-h-screen bg-muted/40" />}><PaymentInner /></ClientOnly>;
}
