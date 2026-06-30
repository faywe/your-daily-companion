import { createFileRoute } from "@tanstack/react-router";
import {
  Bell, RefreshCw, Search, Plus, Minus, ChevronLeft, ArrowUpRight, ArrowDownRight,
  ShoppingBag, Wallet, Receipt, Users, Package, BarChart3, Boxes,
  Home, ScanLine, LayoutGrid, FileText, Settings, Hexagon, Sparkles,
  CreditCard, Banknote, QrCode, ArrowRight, Check, Eye, EyeOff,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "POSpro — Premium Point of Sale" },
      { name: "description", content: "A modern, premium mobile Point of Sale app." },
    ],
  }),
  component: App,
});

type Screen = "splash" | "signin" | "home" | "pos" | "product";

function App() {
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <div className="mx-auto min-h-screen w-full max-w-[480px] bg-background text-foreground">
      {screen === "splash" && <Splash go={() => setScreen("signin")} />}
      {screen === "signin" && <SignIn go={() => setScreen("home")} />}
      {screen === "home" && <Dashboard go={setScreen} />}
      {screen === "pos" && <POSCheckout back={() => setScreen("home")} />}
      {screen === "product" && <AddProduct back={() => setScreen("home")} />}
    </div>
  );
}

/* ---------- Splash ---------- */
function Splash({ go }: { go: () => void }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-primary px-8 text-primary-foreground">
      <div className="absolute inset-0 bg-gradient-glow" />
      <div className="absolute -left-20 -top-10 h-72 w-72 rounded-full bg-primary-glow/40 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-white shadow-2xl">
          <div className="relative">
            <Hexagon className="size-14 text-primary" strokeWidth={1.5} />
            <div className="absolute inset-0 m-auto h-6 w-6 rotate-12 rounded bg-orange-500" />
          </div>
        </div>
        <h1 className="mt-6 font-serif text-6xl tracking-tight">POSpro</h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.4em] text-white/70">Sell · Track · Grow</p>
      </div>
      <button
        onClick={go}
        className="absolute bottom-12 left-1/2 z-10 inline-flex h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-primary shadow-2xl active:scale-95"
      >
        Get started <ArrowRight className="size-4" />
      </button>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 text-[10px] text-white/60">
        <Sparkles className="size-3" /> v2.0 redesign
      </div>
    </div>
  );
}

/* ---------- Sign In ---------- */
function SignIn({ go }: { go: () => void }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex min-h-screen flex-col px-6 pb-8 pt-12">
      <div className="text-center text-sm font-semibold">Sign In</div>
      <div className="mt-8 flex flex-col items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary shadow-crimson">
          <Hexagon className="size-8 text-white" strokeWidth={1.8} />
        </div>
        <h2 className="mt-6 font-serif text-4xl tracking-tight">Welcome back</h2>
        <p className="mt-1 text-sm text-muted-foreground">Sign in to continue to POSpro</p>
      </div>

      <div className="mt-8 space-y-4">
        <div>
          <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Email</label>
          <input
            defaultValue="hello@shaidulstore.com"
            className="mt-1.5 h-13 h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
        <div>
          <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Password</label>
          <div className="relative mt-1.5">
            <input
              type={show ? "text" : "password"}
              defaultValue="supersecret"
              className="h-12 w-full rounded-xl border border-border bg-card px-4 pr-11 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <button onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground">
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground">
            <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-primary">
              <Check className="size-3 text-white" />
            </span>
            Remember me
          </label>
          <a className="font-semibold text-primary">Forgot password?</a>
        </div>
      </div>

      <button
        onClick={go}
        className="mt-7 flex h-13 h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson active:scale-[0.98]"
      >
        Sign In <ArrowRight className="size-4" />
      </button>

      <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
        <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="h-11 rounded-xl border border-border bg-card text-xs font-semibold">Apple</button>
        <button className="h-11 rounded-xl border border-border bg-card text-xs font-semibold">Google</button>
      </div>

      <p className="mt-auto pt-8 text-center text-xs text-muted-foreground">
        Don't have an account? <span className="font-semibold text-primary">Sign Up</span>
      </p>
    </div>
  );
}

/* ---------- Dashboard ---------- */
const quickActions = [
  { icon: ShoppingBag, label: "Sales", tint: "bg-rose-50 text-rose-600" },
  { icon: ScanLine, label: "POS", tint: "bg-amber-50 text-amber-600", to: "pos" as const },
  { icon: Boxes, label: "Inventory", tint: "bg-emerald-50 text-emerald-600" },
  { icon: Users, label: "Parties", tint: "bg-sky-50 text-sky-600" },
  { icon: Package, label: "Products", tint: "bg-violet-50 text-violet-600", to: "product" as const },
  { icon: Receipt, label: "Invoices", tint: "bg-orange-50 text-orange-600" },
  { icon: BarChart3, label: "Reports", tint: "bg-teal-50 text-teal-600" },
  { icon: Wallet, label: "Expenses", tint: "bg-fuchsia-50 text-fuchsia-600" },
];

function Sparkline() {
  return (
    <svg viewBox="0 0 120 40" className="h-10 w-full">
      <defs>
        <linearGradient id="sp" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,30 L15,22 L28,26 L42,14 L58,18 L74,8 L90,16 L105,6 L120,12 L120,40 L0,40 Z" fill="url(#sp)" />
      <path d="M0,30 L15,22 L28,26 L42,14 L58,18 L74,8 L90,16 L105,6 L120,12" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dashboard({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="relative min-h-screen bg-muted/40 pb-28">
      {/* Header */}
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 pt-12">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-white shadow-crimson">SK</div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">Shaidul Store</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Pro · 7 days left
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <RefreshCw className="size-4 text-muted-foreground" />
          </button>
          <button className="relative grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
            <Bell className="size-4 text-muted-foreground" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
          </button>
        </div>
      </header>

      <main className="mt-5 px-5">
        {/* Hero card */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-primary p-5 text-white shadow-crimson">
          <div className="absolute inset-0 bg-gradient-glow" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-widest text-white/70">Today's revenue</div>
              <div className="mt-1 font-serif text-5xl tracking-tight">
                $12,480<span className="font-sans text-base">.50</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs text-white/90">
                <ArrowUpRight className="size-3.5" /> +18.2% vs yesterday
              </div>
            </div>
            <button className="shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">View all</button>
          </div>
          <div className="relative z-10 mt-3"><Sparkline /></div>
          <div className="relative z-10 mt-3 grid grid-cols-3 gap-3 border-t border-white/15 pt-3 text-xs">
            <div><div className="text-white/70">Orders</div><div className="font-semibold">142</div></div>
            <div><div className="text-white/70">Avg ticket</div><div className="font-semibold">$87.90</div></div>
            <div><div className="text-white/70">Refunds</div><div className="font-semibold">2</div></div>
          </div>
        </section>

        {/* KPI strip */}
        <section className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">Income</span>
              <ArrowUpRight className="size-3.5 text-success" />
            </div>
            <div className="mt-1 text-lg font-bold">$5,210</div>
            <div className="text-[11px] text-success">+12% this week</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">Expense</span>
              <ArrowDownRight className="size-3.5 text-destructive" />
            </div>
            <div className="mt-1 text-lg font-bold">$1,840</div>
            <div className="text-[11px] text-destructive">-4% this week</div>
          </div>
        </section>

        {/* Quick actions */}
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Quick actions</h3>
            <a className="text-[11px] font-semibold text-primary">Customize</a>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {quickActions.map((a) => (
              <button
                key={a.label}
                onClick={() => a.to && go(a.to)}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card p-3 shadow-soft active:scale-95"
              >
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${a.tint}`}>
                  <a.icon className="size-4" />
                </span>
                <span className="text-[10px] font-medium">{a.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Recent orders */}
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent orders</h3>
            <a className="text-[11px] font-semibold text-primary">See all</a>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { id: "#INV-2391", name: "Abdul Karim", amt: "$248.00", tag: "Paid", tone: "bg-success/10 text-success" },
              { id: "#INV-2390", name: "Maya Chen", amt: "$1,240.00", tag: "Due", tone: "bg-warning/15 text-amber-700" },
              { id: "#INV-2389", name: "Walk-in", amt: "$36.50", tag: "Paid", tone: "bg-success/10 text-success" },
            ].map((o) => (
              <div key={o.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-soft">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted text-xs font-bold">
                  {o.name.split(" ").map((s) => s[0]).join("").slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{o.name}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">{o.id}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">{o.amt}</div>
                  <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${o.tone}`}>{o.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[480px] px-3 pb-3">
        <div className="flex items-center justify-around rounded-3xl border border-border bg-card/95 px-2 py-2.5 shadow-elevated backdrop-blur-xl">
          {[
            { icon: Home, label: "Home", active: true },
            { icon: ScanLine, label: "POS", onClick: () => go("pos") },
            { icon: null, label: "" },
            { icon: FileText, label: "Reports" },
            { icon: Settings, label: "Settings" },
          ].map((t, i) =>
            t.icon ? (
              <button
                key={i}
                onClick={t.onClick}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 ${t.active ? "text-primary" : "text-muted-foreground"}`}
              >
                <t.icon className="size-5" strokeWidth={t.active ? 2.4 : 1.8} />
                <span className="text-[9px] font-semibold">{t.label}</span>
              </button>
            ) : (
              <button
                key={i}
                onClick={() => go("pos")}
                className="-mt-7 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-white shadow-crimson ring-4 ring-background"
              >
                <LayoutGrid className="size-6" />
              </button>
            )
          )}
        </div>
      </nav>
    </div>
  );
}

/* ---------- POS Checkout ---------- */
const catalog = [
  { name: "Espresso", price: 3.5, cat: "Coffee", emoji: "☕" },
  { name: "Cappuccino", price: 4.8, cat: "Coffee", emoji: "🥛" },
  { name: "Croissant", price: 3.2, cat: "Bakery", emoji: "🥐" },
  { name: "Avo Toast", price: 8.5, cat: "Brunch", emoji: "🥑" },
];

function POSCheckout({ back }: { back: () => void }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-5 pt-12">
        <button onClick={back} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
          <ChevronLeft className="size-4" />
        </button>
        <div className="min-w-0 text-center">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Order</div>
          <div className="truncate font-serif text-xl">#A-2412</div>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
          <Search className="size-4 text-muted-foreground" />
        </button>
      </header>

      {/* Categories */}
      <div className="mt-4 flex gap-2 overflow-x-auto px-5 no-scrollbar">
        {["All", "Coffee", "Tea", "Bakery", "Brunch", "Drinks"].map((c, i) => (
          <button
            key={c}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold ${
              i === 0 ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Catalog grid */}
      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        {catalog.map((p) => (
          <button key={p.name} className="rounded-2xl border border-border bg-card p-3 text-left shadow-soft active:scale-95">
            <div className="flex h-20 w-full items-center justify-center rounded-xl bg-muted text-4xl">{p.emoji}</div>
            <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">{p.cat}</div>
            <div className="text-sm font-semibold">{p.name}</div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-sm font-bold">${p.price.toFixed(2)}</span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson">
                <Plus className="size-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="h-6" />

      {/* Cart sheet */}
      <section className="mt-auto rounded-t-3xl border-t border-border bg-card p-5 shadow-elevated">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Current order · 3 items</div>
          <button className="text-[11px] font-semibold text-primary">Clear</button>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { name: "Cappuccino", qty: 2, price: 4.8, emoji: "🥛" },
            { name: "Avo Toast", qty: 1, price: 8.5, emoji: "🥑" },
          ].map((i) => (
            <div key={i.name} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl bg-muted/60 p-2.5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-card text-lg">{i.emoji}</div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">{i.name}</div>
                <div className="text-[11px] text-muted-foreground">${i.price.toFixed(2)} ea</div>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-full bg-card p-1">
                <button className="grid h-6 w-6 place-items-center rounded-full border border-border"><Minus className="size-3" /></button>
                <span className="w-4 text-center text-xs font-bold">{i.qty}</span>
                <button className="grid h-6 w-6 place-items-center rounded-full bg-gradient-primary text-white"><Plus className="size-3" /></button>
              </div>
              <div className="w-14 shrink-0 text-right text-sm font-bold">${(i.qty * i.price).toFixed(2)}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1 border-t border-border pt-3 text-xs">
          <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>$18.10</span></div>
          <div className="flex justify-between text-muted-foreground"><span>Tax (8%)</span><span>$1.45</span></div>
          <div className="mt-1 flex items-center justify-between font-bold"><span>Total</span><span className="font-serif text-2xl">$19.55</span></div>
        </div>
        <div className="mt-3 grid grid-cols-[auto_auto_auto_minmax(0,1fr)] items-center gap-2">
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background"><Banknote className="size-5" /></button>
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background"><CreditCard className="size-5" /></button>
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background"><QrCode className="size-5" /></button>
          <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson">
            Charge <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ---------- Add product ---------- */
function AddProduct({ back }: { back: () => void }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-5 pt-12">
        <button onClick={back} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card">
          <ChevronLeft className="size-4" />
        </button>
        <div className="truncate text-center text-sm font-semibold">Add product</div>
        <button className="rounded-full bg-foreground px-3.5 py-2 text-[11px] font-semibold text-background">Save</button>
      </header>

      <main className="flex-1 px-5 pb-6 pt-5">
        <div className="rounded-3xl border border-dashed border-border bg-card p-6 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-muted text-3xl">📦</div>
          <button className="mt-3 text-xs font-semibold text-primary">Upload photo</button>
        </div>

        <div className="mt-4 space-y-3">
          {[
            { label: "Product name", val: "Honey Lavender Latte", hint: "Required" },
            { label: "Category", val: "Coffee · Specialty" },
            { label: "Brand", val: "House blend" },
          ].map((f) => (
            <div key={f.label} className="rounded-2xl border border-border bg-card p-3.5 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{f.label}</span>
                {f.hint && <span className="text-[10px] font-semibold text-primary">{f.hint}</span>}
              </div>
              <div className="mt-1 truncate text-sm font-semibold">{f.val}</div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            {[
              { l: "Sale price", v: "$5.80" },
              { l: "Cost", v: "$2.10" },
              { l: "Stock", v: "248 pcs" },
              { l: "SKU", v: "HLL-0241", mono: true },
            ].map((f) => (
              <div key={f.l} className="rounded-2xl border border-border bg-card p-3.5 shadow-soft">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{f.l}</div>
                <div className={`mt-1 text-sm font-bold ${f.mono ? "font-mono" : ""}`}>{f.v}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-3.5 shadow-soft">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Modifiers</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Oat milk +$0.50", "Extra shot +$1.00", "Decaf", "Iced"].map((m) => (
                <span key={m} className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium">{m}</span>
              ))}
              <button className="rounded-full border border-dashed border-primary/40 px-2.5 py-1 text-[11px] font-semibold text-primary">+ Add</button>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 border-t border-border bg-card/90 px-5 py-3 backdrop-blur">
        <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson">
          Save product <Check className="size-4" />
        </button>
      </div>
    </div>
  );
}
