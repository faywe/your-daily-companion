import { Link, useRouterState } from "@tanstack/react-router";
import { ScanLine, Receipt, Boxes, BarChart3, User, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart, cartTotals } from "@/lib/cart-store";

const tabs = [
  { to: "/pos", label: "POS", icon: ScanLine },
  { to: "/orders", label: "Orders", icon: Receipt },
  { to: "/inventory", label: "Stock", icon: Boxes },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const cart = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const { count, total } = cartTotals(cart);
  const showCart = mounted && count > 0 && !path.startsWith("/cart") && !path.startsWith("/checkout") && !path.startsWith("/payment") && !path.startsWith("/receipt");


  return (
    <>
      {showCart && (
        <div className="fixed inset-x-0 bottom-20 z-30 mx-auto max-w-[480px] px-4">
          <Link
            to="/cart"
            className="flex items-center justify-between gap-3 rounded-2xl bg-foreground px-4 py-3 text-background shadow-elevated active:scale-[0.98]"
          >
            <span className="flex items-center gap-3">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
                <ShoppingBag className="size-4" />
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 font-mono text-[10px] font-bold text-foreground">
                  {count}
                </span>
              </span>
              <span className="text-sm font-semibold">View cart</span>
            </span>
            <span className="flex items-center gap-2 text-sm font-bold">
              ${total.toFixed(2)}
              <span className="text-xs opacity-70">→</span>
            </span>
          </Link>
        </div>
      )}
      <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[480px] px-3 pb-3 pt-1">
        <div className="grid grid-cols-5 items-center rounded-3xl border border-border bg-card/95 px-1 py-1.5 shadow-elevated backdrop-blur-xl">
          {tabs.map((t) => {
            const active = path === t.to || path.startsWith(t.to + "/");
            const Icon = t.icon;
            return (
              <Link
                key={t.to}
                to={t.to}
                className={`flex flex-col items-center gap-0.5 rounded-2xl py-2 transition ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <span className={`grid h-7 w-7 place-items-center rounded-xl ${active ? "bg-primary/10" : ""}`}>
                  <Icon className="size-4" strokeWidth={active ? 2.4 : 1.8} />
                </span>
                <span className="text-[9px] font-semibold tracking-wide">{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
