import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Store, Check, MapPin, Users } from "lucide-react";
import { useState } from "react";
import { stores } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/store-select")({
  head: () => ({
    meta: [
      { title: "Choose store — POSpro" },
      { name: "description", content: "Pick a store location to start the shift." },
    ],
  }),
  component: StoreSelect,
});

function StoreSelect() {
  const nav = useNavigate();
  const [picked, setPicked] = useState("downtown");

  return (
    <div className="flex min-h-screen flex-col bg-muted/40 pb-8">
      <ScreenHeader title="Choose store" back="/login" />
      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Where are you working today?</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your sales, inventory and shift will sync to this location.</p>
      </div>

      <div className="mt-6 space-y-3 px-5">
        {stores.map((s) => {
          const active = picked === s.id;
          const closed = s.status === "Closed";
          return (
            <button
              key={s.id}
              disabled={closed}
              onClick={() => setPicked(s.id)}
              className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card p-4 text-left shadow-soft transition active:scale-[0.99] ${
                active ? "border-primary ring-2 ring-primary/15" : "border-border"
              } ${closed ? "opacity-50" : ""}`}
            >
              <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${active ? "bg-gradient-primary text-white shadow-crimson" : "bg-muted text-foreground"}`}>
                <Store className="size-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-semibold">{s.name}</span>
                  <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${closed ? "bg-muted text-muted-foreground" : "bg-success/10 text-success"}`}>
                    {s.status}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="size-3" />{s.address}</span>
                  <span className="inline-flex items-center gap-1"><Users className="size-3" />{s.staff}</span>
                </div>
              </div>
              {active && (
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <Check className="size-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => nav({ to: "/pos" })}
        className="mx-5 mt-auto flex h-13 h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson"
      >
        Start shift
      </button>
    </div>
  );
}
