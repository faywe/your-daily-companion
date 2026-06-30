import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Settings, Users, UserCog, Store, CreditCard, Bell, HelpCircle, LogOut, Sparkles } from "lucide-react";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({
    meta: [
      { title: "Profile — POSpro" },
      { name: "description", content: "Cashier profile and account settings." },
    ],
  }),
  component: Profile,
});

const groups = [
  {
    label: "Business",
    items: [
      { icon: Store, label: "Stores", to: "/store-select" },
      { icon: Users, label: "Customers", to: "/customers" },
      { icon: UserCog, label: "Staff & shifts", to: "/staff" },
    ],
  },
  {
    label: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", to: "/notifications" },
      { icon: CreditCard, label: "Payments", to: "/settings" },
      { icon: Settings, label: "Settings", to: "/settings" },
    ],
  },
  {
    label: "Support",
    items: [
      { icon: HelpCircle, label: "Help center", to: "/settings" },
      { icon: LogOut, label: "Sign out", to: "/login" },
    ],
  },
] as const;

function Profile() {
  return (
    <div>
      <ScreenHeader title="Profile" />

      <div className="px-5">
        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-lg font-bold text-white shadow-crimson">
              SK
            </div>
            <div className="min-w-0">
              <div className="truncate text-base font-semibold">Shaidul Khan</div>
              <div className="truncate text-[11px] text-muted-foreground">Owner · Downtown flagship</div>
              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                <Sparkles className="size-2.5" /> Pro plan
              </div>
            </div>
            <button className="rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold">Edit</button>
          </div>

          <div className="mt-5 grid grid-cols-3 divide-x divide-border rounded-2xl bg-muted/60 p-3 text-center">
            <div><div className="font-serif text-xl">142</div><div className="text-[10px] uppercase text-muted-foreground">Orders</div></div>
            <div><div className="font-serif text-xl">$4.2k</div><div className="text-[10px] uppercase text-muted-foreground">Sales</div></div>
            <div><div className="font-serif text-xl">24</div><div className="text-[10px] uppercase text-muted-foreground">Customers</div></div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-5 px-5">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="px-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{g.label}</div>
            <div className="mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              {g.items.map((it, i) => (
                <Link
                  key={it.label}
                  to={it.to}
                  className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-border" : ""}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted text-foreground">
                    <it.icon className="size-4" />
                  </span>
                  <span className="min-w-0 truncate text-sm font-medium">{it.label}</span>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="pt-2 text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          POSpro v2.0.1 · Build 2026.06
        </div>
      </div>
    </div>
  );
}
