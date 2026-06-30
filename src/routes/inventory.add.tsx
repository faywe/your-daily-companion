import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ScanLine } from "lucide-react";
import { useState } from "react";
import { categories } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/inventory/add")({
  head: () => ({
    meta: [
      { title: "Add product — POSpro" },
      { name: "description", content: "Add a new product to inventory." },
    ],
  }),
  component: AddProductPage,
});

function AddProductPage() {
  const nav = useNavigate();
  const [cat, setCat] = useState("coffee");

  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <ScreenHeader
        title="Add product"
        back="/inventory"
        right={
          <button
            onClick={() => nav({ to: "/inventory" })}
            className="rounded-full bg-foreground px-3.5 py-2 text-[11px] font-semibold text-background"
          >
            Save
          </button>
        }
      />

      <div className="flex-1 px-5 pb-6 pt-2">
        <div className="rounded-3xl border border-dashed border-border bg-card p-6 text-center shadow-soft">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-2xl bg-muted text-4xl">📦</div>
          <button className="mt-3 text-xs font-semibold text-primary">Upload photo</button>
        </div>

        <div className="mt-5 space-y-3">
          <Field label="Product name" required>
            <input
              defaultValue="Honey Lavender Latte"
              className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </Field>

          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Category</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {categories.filter((c) => c.id !== "all").map((c) => {
                const active = cat === c.id;
                const Icon = c.Icon;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCat(c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                      active ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground"
                    }`}
                  >
                    <Icon className="size-3.5" /> {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          <Field label="Brand">
            <input
              defaultValue="House blend"
              className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </Field>

          <Field label="Barcode / SKU">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <input
                defaultValue="HLL-0241"
                className="h-12 w-full rounded-xl border border-border bg-card px-4 font-mono text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
              <button className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-white shadow-crimson">
                <ScanLine className="size-5" />
              </button>
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Sale price"><PriceInput defaultValue="5.80" /></Field>
            <Field label="Cost"><PriceInput defaultValue="2.10" /></Field>
            <Field label="Stock"><input defaultValue="248" className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" /></Field>
            <Field label="Unit"><input defaultValue="pcs" className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" /></Field>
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
      </div>

      <div className="sticky bottom-0 border-t border-border bg-card/90 px-5 py-3 backdrop-blur">
        <button
          onClick={() => nav({ to: "/inventory" })}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson active:scale-[0.98]"
        >
          Save product <Check className="size-4" />
        </button>
      </div>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <span>{label}</span>
        {required && <span className="font-semibold text-primary">Required</span>}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function PriceInput({ defaultValue }: { defaultValue: string }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
      <input
        defaultValue={defaultValue}
        className="h-12 w-full rounded-xl border border-border bg-card pl-7 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
    </div>
  );
}
