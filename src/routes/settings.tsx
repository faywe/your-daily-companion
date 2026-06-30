import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Moon, Globe, Printer, Volume2, ShieldCheck, Languages } from "lucide-react";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — POSpro" },
      { name: "description", content: "App preferences and configuration." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const [dark, setDark] = useState(false);
  const [sound, setSound] = useState(true);
  const [printer, setPrinter] = useState(true);

  return (
    <div className="min-h-screen bg-muted/40 pb-8">
      <ScreenHeader title="Settings" back="/profile" />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Preferences</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tailor POSpro to your store.</p>
      </div>

      <div className="mt-5 space-y-5 px-5">
        <Group label="Display">
          <Toggle icon={Moon} label="Dark mode" desc="Easier on the eyes at night" v={dark} on={() => setDark((s) => !s)} />
          <Item icon={Languages} label="Language" value="English (US)" />
          <Item icon={Globe} label="Currency" value="USD · $" />
        </Group>

        <Group label="Hardware">
          <Toggle icon={Volume2} label="Cashier sounds" desc="Tap & success cues" v={sound} on={() => setSound((s) => !s)} />
          <Toggle icon={Printer} label="Auto-print receipts" desc="When charge succeeds" v={printer} on={() => setPrinter((s) => !s)} />
        </Group>

        <Group label="Security">
          <Item icon={ShieldCheck} label="Two-factor auth" value="On" />
          <Item icon={ShieldCheck} label="Cashier PIN lock" value="4 digits" />
        </Group>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="px-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">{children}</div>
    </div>
  );
}

function Item({ icon: Icon, label, value }: { icon: typeof Moon; label: string; value: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3.5 last:border-b-0">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted"><Icon className="size-4" /></span>
      <span className="min-w-0 truncate text-sm font-medium">{label}</span>
      <span className="text-[11px] font-semibold text-muted-foreground">{value}</span>
    </div>
  );
}

function Toggle({ icon: Icon, label, desc, v, on }: { icon: typeof Moon; label: string; desc: string; v: boolean; on: () => void }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3.5 last:border-b-0">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted"><Icon className="size-4" /></span>
      <div className="min-w-0">
        <div className="truncate text-sm font-medium">{label}</div>
        <div className="truncate text-[11px] text-muted-foreground">{desc}</div>
      </div>
      <button
        onClick={on}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${v ? "bg-gradient-primary" : "bg-muted"}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${v ? "left-5" : "left-0.5"}`}
        />
      </button>
    </div>
  );
}
