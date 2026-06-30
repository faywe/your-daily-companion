import { createFileRoute } from "@tanstack/react-router";
import {
  Bell, RefreshCw, Search, Plus, Minus, ChevronRight, ArrowUpRight, ArrowDownRight,
  ShoppingBag, Wallet, Receipt, Users, Package, BarChart3, Boxes, Tag,
  Home, ScanLine, LayoutGrid, FileText, Settings, Hexagon, Sparkles,
  CreditCard, Banknote, QrCode, ArrowRight, Check, Eye, EyeOff,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "POSpro — Premium Point of Sale" },
      { name: "description", content: "A modern, premium mobile Point of Sale experience. Sell, track, and grow — beautifully." },
      { property: "og:title", content: "POSpro — Premium Point of Sale" },
      { property: "og:description", content: "A modern, premium mobile Point of Sale experience." },
    ],
  }),
  component: Showcase,
});

/* ---------- Shared device frame ---------- */
function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-[760px] w-[370px] rounded-[3rem] border border-border bg-ink p-[10px] shadow-elevated">
        <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-background">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-30 h-[26px] w-[120px] -translate-x-1/2 rounded-full bg-ink" />
          {/* Status bar */}
          <div className="relative z-20 flex items-center justify-between px-7 pt-3.5 text-[11px] font-semibold tracking-tight text-foreground">
            <span>9:41</span>
            <span className="flex items-center gap-1 opacity-80">
              <span className="inline-block h-2 w-3 rounded-sm bg-foreground/80" />
              <span className="inline-block h-2 w-2 rounded-full bg-foreground/80" />
              <span className="inline-block h-2 w-5 rounded-sm border border-foreground/60" />
            </span>
          </div>
          <div className="absolute inset-0 pt-9">{children}</div>
        </div>
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
    </div>
  );
}

/* ---------- Splash ---------- */
function Splash() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-primary text-primary-foreground">
      <div className="absolute inset-0 bg-gradient-glow" />
      <div className="absolute -left-20 -top-10 h-72 w-72 rounded-full bg-primary-glow/40 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-primary-glow/30 blur-3xl" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-2xl">
          <div className="relative">
            <Hexagon className="size-12 text-primary" strokeWidth={1.5} />
            <div className="absolute inset-0 m-auto h-5 w-5 rotate-12 rounded-sm bg-orange-500" />
          </div>
        </div>
        <h1 className="mt-6 font-serif text-5xl tracking-tight">POSpro</h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.4em] text-white/70">Sell · Track · Grow</p>
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2 text-[11px] text-white/80">
            <Sparkles className="size-3.5" />
            <span>Loading your storefront…</span>
          </div>
          <div className="mt-3 h-1 w-40 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-2/3 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sign In ---------- */
function SignIn() {
  const [show, setShow] = useState(false);
  return (
    <div className="flex h-full flex-col px-6 pb-6">
      <div className="pt-2 text-center text-sm font-semibold text-foreground">Sign In</div>
      <div className="mt-6 flex flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary shadow-crimson">
          <Hexagon className="size-7 text-white" strokeWidth={1.8} />
        </div>
        <h2 className="mt-5 font-serif text-3xl tracking-tight">Welcome back</h2>
        <p className="mt-1 text-xs text-muted-foreground">Sign in to continue to POSpro</p>
      </div>

      <div className="mt-7 space-y-4">
        <div>
          <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Email</label>
          <input
            defaultValue="hello@shaidulstore.com"
            className="mt-1.5 h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
        <div>
          <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Password</label>
          <div className="relative mt-1.5">
            <input
              type={show ? "text" : "password"}
              defaultValue="supersecret"
              className="h-12 w-full rounded-xl border border-border bg-card px-4 pr-11 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <button onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-muted">
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground">
            <span className="flex h-4 w-4 items-center justify-center rounded-[5px] border border-primary bg-primary">
              <Check className="size-3 text-white" />
            </span>
            Remember me
          </label>
          <a className="font-semibold text-primary">Forgot password?</a>
        </div>
      </div>

      <button className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-crimson transition active:scale-[0.98]">
        Sign In <ArrowRight className="size-4" />
      </button>

      <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
        <div className="h-px flex-1 bg-border" /> or continue with <div className="h-px flex-1 bg-border" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="h-11 rounded-xl border border-border bg-card text-xs font-semibold">Apple</button>
        <button className="h-11 rounded-xl border border-border bg-card text-xs font-semibold">Google</button>
      </div>

      <p className="mt-auto text-center text-xs text-muted-foreground">
        Don't have an account? <span className="font-semibold text-primary">Sign Up</span>
      </p>
    </div>
  );
}

/* ---------- Dashboard / Home ---------- */
const quickActions = [
  { icon: ShoppingBag, label: "Sales", tint: "bg-rose-50 text-rose-600" },
  { icon: ScanLine, label: "POS", tint: "bg-amber-50 text-amber-600" },
  { icon: Boxes, label: "Inventory", tint: "bg-emerald-50 text-emerald-600" },
  { icon: Users, label: "Parties", tint: "bg-sky-50 text-sky-600" },
  { icon: Package, label: "Products", tint: "bg-violet-50 text-violet-600" },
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

function Dashboard() {
  return (
    <div className="relative flex h-full flex-col bg-muted/40">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-white shadow-crimson">SK</div>
          <div>
            <div className="text-sm font-semibold">Shaidul Store</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-success" />
              Pro plan · 7 days left
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card">
            <RefreshCw className="size-4 text-muted-foreground" />
          </button>
          <button className="relative grid h-9 w-9 place-items-center rounded-full border border-border bg-card">
            <Bell className="size-4 text-muted-foreground" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-y-auto px-5 pb-28">
        {/* Hero card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-5 text-white shadow-crimson">
          <div className="absolute inset-0 bg-gradient-glow" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-white/70">Today's revenue</div>
              <div className="mt-1 font-serif text-4xl tracking-tight">$12,480<span className="font-sans text-base">.50</span></div>
              <div className="mt-1 flex items-center gap-1 text-xs text-white/90">
                <ArrowUpRight className="size-3.5" /> +18.2% vs yesterday
              </div>
            </div>
            <button className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold backdrop-blur">View all</button>
          </div>
          <div className="relative z-10 mt-3"><Sparkline /></div>
          <div className="relative z-10 mt-3 grid grid-cols-3 gap-3 border-t border-white/15 pt-3 text-xs">
            <div><div className="text-white/70">Orders</div><div className="font-semibold">142</div></div>
            <div><div className="text-white/70">Avg ticket</div><div className="font-semibold">$87.90</div></div>
            <div><div className="text-white/70">Refunds</div><div className="font-semibold">2</div></div>
          </div>
        </div>

        {/* KPI strip */}
        <div className="mt-4 grid grid-cols-2 gap-3">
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
        </div>

        {/* Quick actions */}
        <div className="mt-5 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Quick actions</h3>
          <a className="text-[11px] font-semibold text-primary">Customize</a>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {quickActions.map((a) => (
            <button key={a.label} className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card p-3 shadow-soft transition active:scale-95">
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${a.tint}`}><a.icon className="size-4" /></span>
              <span className="text-[10px] font-medium text-foreground">{a.label}</span>
            </button>
          ))}
        </div>

        {/* Recent orders */}
        <div className="mt-5 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Recent orders</h3>
          <a className="text-[11px] font-semibold text-primary">See all</a>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { id: "#INV-2391", name: "Abdul Karim", amt: "$248.00", tag: "Paid", tone: "bg-success/10 text-success" },
            { id: "#INV-2390", name: "Maya Chen", amt: "$1,240.00", tag: "Due", tone: "bg-warning/15 text-warning-foreground" },
            { id: "#INV-2389", name: "Walk-in", amt: "$36.50", tag: "Paid", tone: "bg-success/10 text-success" },
          ].map((o) => (
            <div key={o.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-3.5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-muted text-xs font-bold">{o.name.split(" ").map(s=>s[0]).join("").slice(0,2)}</div>
                <div>
                  <div className="text-sm font-semibold">{o.name}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">{o.id}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold">{o.amt}</div>
                <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${o.tone}`}>{o.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="mx-3 mb-3 flex items-center justify-around rounded-3xl border border-border bg-card/95 px-2 py-2.5 shadow-elevated backdrop-blur-xl">
          {[
            { icon: Home, label: "Home", active: true },
            { icon: ScanLine, label: "POS" },
            { icon: null, label: "" },
            { icon: FileText, label: "Reports" },
            { icon: Settings, label: "Settings" },
          ].map((t, i) =>
            t.icon ? (
              <button key={i} className={`flex flex-col items-center gap-0.5 px-3 py-1 ${t.active ? "text-primary" : "text-muted-foreground"}`}>
                <t.icon className="size-5" strokeWidth={t.active ? 2.4 : 1.8} />
                <span className="text-[9px] font-semibold">{t.label}</span>
              </button>
            ) : (
              <button key={i} className="-mt-7 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-white shadow-crimson ring-4 ring-background">
                <LayoutGrid className="size-6" />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- POS Checkout ---------- */
const catalog = [
  { name: "Espresso", price: 3.5, cat: "Coffee", emoji: "☕" },
  { name: "Cappuccino", price: 4.8, cat: "Coffee", emoji: "🥛" },
  { name: "Croissant", price: 3.2, cat: "Bakery", emoji: "🥐" },
  { name: "Avo Toast", price: 8.5, cat: "Brunch", emoji: "🥑" },
  { name: "Matcha Latte", price: 5.5, cat: "Tea", emoji: "🍵" },
  { name: "Choco Cookie", price: 2.4, cat: "Bakery", emoji: "🍪" },
];

function POSCheckout() {
  return (
    <div className="flex h-full flex-col bg-muted/40">
      <div className="flex items-center justify-between px-5 pt-2">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Order</div>
          <div className="font-serif text-2xl tracking-tight">#A‑2412</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card"><Search className="size-4 text-muted-foreground" /></button>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card"><ScanLine className="size-4 text-muted-foreground" /></button>
        </div>
      </div>

      {/* Categories */}
      <div className="mt-3 flex gap-2 overflow-x-auto px-5 no-scrollbar">
        {["All", "Coffee", "Tea", "Bakery", "Brunch", "Drinks"].map((c, i) => (
          <button key={c} className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold ${i === 0 ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground"}`}>{c}</button>
        ))}
      </div>

      {/* Catalog grid */}
      <div className="mt-3 grid grid-cols-2 gap-3 px-5">
        {catalog.slice(0, 4).map((p) => (
          <button key={p.name} className="rounded-2xl border border-border bg-card p-3 text-left shadow-soft transition active:scale-95">
            <div className="flex h-16 w-full items-center justify-center rounded-xl bg-muted text-3xl">{p.emoji}</div>
            <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">{p.cat}</div>
            <div className="text-sm font-semibold">{p.name}</div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-sm font-bold">${p.price.toFixed(2)}</span>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson"><Plus className="size-3.5" /></span>
            </div>
          </button>
        ))}
      </div>

      {/* Cart sheet */}
      <div className="mt-auto rounded-t-3xl border-t border-border bg-card p-5 shadow-elevated">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Current order · 3 items</div>
          <button className="text-[11px] font-semibold text-primary">Clear</button>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { name: "Cappuccino", qty: 2, price: 4.8 },
            { name: "Avo Toast", qty: 1, price: 8.5 },
          ].map((i) => (
            <div key={i.name} className="flex items-center gap-3 rounded-xl bg-muted/60 p-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-card text-lg">{i.name === "Avo Toast" ? "🥑" : "🥛"}</div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{i.name}</div>
                <div className="text-[11px] text-muted-foreground">${i.price.toFixed(2)} ea</div>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-card p-1">
                <button className="grid h-6 w-6 place-items-center rounded-full border border-border"><Minus className="size-3" /></button>
                <span className="w-4 text-center text-xs font-bold">{i.qty}</span>
                <button className="grid h-6 w-6 place-items-center rounded-full bg-gradient-primary text-white"><Plus className="size-3" /></button>
              </div>
              <div className="w-14 text-right text-sm font-bold">${(i.qty * i.price).toFixed(2)}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1 border-t border-border pt-3 text-xs">
          <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>$18.10</span></div>
          <div className="flex justify-between text-muted-foreground"><span>Tax (8%)</span><span>$1.45</span></div>
          <div className="mt-1 flex items-center justify-between text-base font-bold"><span>Total</span><span className="font-serif text-2xl">$19.55</span></div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background"><Banknote className="size-5" /></button>
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background"><CreditCard className="size-5" /></button>
          <button className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-background"><QrCode className="size-5" /></button>
          <button className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson">
            Charge $19.55 <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Add product ---------- */
function AddProduct() {
  return (
    <div className="flex h-full flex-col bg-muted/40">
      <div className="flex items-center justify-between px-5 pt-2">
        <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card"><ChevronRight className="size-4 rotate-180" /></button>
        <div className="text-sm font-semibold">Add product</div>
        <button className="rounded-full bg-foreground px-3 py-1.5 text-[11px] font-semibold text-background">Save</button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6 pt-4">
        <div className="rounded-3xl border border-dashed border-border bg-card p-6 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-muted text-3xl">📦</div>
          <button className="mt-3 text-xs font-semibold text-primary">Upload photo</button>
        </div>

        <div className="mt-4 space-y-3">
          {[
            { label: "Product name", val: "Honey Lavender Latte", hint: "Required" },
            { label: "Category", val: "Coffee · Specialty", hint: "" },
            { label: "Brand", val: "House blend", hint: "" },
          ].map((f) => (
            <div key={f.label} className="rounded-2xl border border-border bg-card p-3.5 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{f.label}</span>
                {f.hint && <span className="text-[10px] font-semibold text-primary">{f.hint}</span>}
              </div>
              <div className="mt-1 text-sm font-semibold">{f.val}</div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            {[
              { l: "Sale price", v: "$5.80" },
              { l: "Cost", v: "$2.10" },
              { l: "Stock", v: "248 pcs" },
              { l: "SKU", v: "HLL‑0241", mono: true },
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
                <span key={m} className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium">
                  {m}
                </span>
              ))}
              <button className="rounded-full border border-dashed border-primary/40 px-2.5 py-1 text-[11px] font-semibold text-primary">+ Add</button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-card/90 px-5 py-3 backdrop-blur">
        <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson">
          Save product <Check className="size-4" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Page shell ---------- */
function Showcase() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-crimson">
              <Hexagon className="size-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">POSpro</div>
              <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">Mobile · v2</div>
            </div>
          </div>
          <div className="hidden gap-7 text-sm text-muted-foreground md:flex">
            <a className="font-semibold text-foreground">Showcase</a>
            <a>Features</a>
            <a>Pricing</a>
            <a>Changelog</a>
          </div>
          <button className="rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background">
            Start free trial
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-60" />
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-10">
          <div className="grid items-end gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-[11px] font-semibold text-muted-foreground shadow-soft backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                v2.0 · A premium redesign
              </div>
              <h1 className="mt-5 font-serif text-6xl leading-[1.02] tracking-tight md:text-7xl">
                The point of sale, <em className="italic text-primary">reimagined</em>.
              </h1>
              <p className="mt-5 max-w-xl text-base text-muted-foreground">
                A modern, premium mobile POS — calm typography, refined crimson, and a checkout flow that actually feels good in your hand. Every pixel rebuilt from the original POSpro brief.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-primary px-5 text-sm font-semibold text-white shadow-crimson">
                  Explore the flow <ArrowRight className="size-4" />
                </button>
                <button className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold">
                  <Tag className="size-4" /> See the brand
                </button>
              </div>

              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
                <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Faster checkout</dt><dd className="mt-1 font-serif text-3xl">3.2×</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Tap targets</dt><dd className="mt-1 font-serif text-3xl">44pt</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Type scale</dt><dd className="mt-1 font-serif text-3xl">8pt</dd></div>
              </dl>
            </div>

            <div className="relative mx-auto md:mx-0 md:justify-self-end">
              <div className="absolute -inset-10 -z-10 rounded-full bg-primary/15 blur-3xl" />
              <Phone label="01 — Splash"><Splash /></Phone>
            </div>
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">02 · Core screens</div>
            <h2 className="mt-2 font-serif text-4xl tracking-tight">A full flow, not a single mockup.</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-muted-foreground md:block">
            Sign in, run the floor, take payment, manage your catalog. Each screen carries the same calm rhythm and tactile feedback.
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 xl:grid-cols-4">
          <Phone label="02 — Sign in"><SignIn /></Phone>
          <Phone label="03 — Dashboard"><Dashboard /></Phone>
          <Phone label="04 — POS checkout"><POSCheckout /></Phone>
          <Phone label="05 — Add product"><AddProduct /></Phone>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Hexagon className="size-4 text-primary" />
            <span className="font-semibold text-foreground">POSpro</span>
            <span>· Premium Point of Sale</span>
          </div>
          <div className="font-mono uppercase tracking-widest">© 2026 · Designed in mobile-first</div>
        </div>
      </footer>
    </main>
  );
}
