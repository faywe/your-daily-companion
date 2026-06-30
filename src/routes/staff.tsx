import { createFileRoute } from "@tanstack/react-router";
import { Plus, Clock } from "lucide-react";
import { staff, fmt } from "@/lib/pos-data";
import { ScreenHeader } from "@/components/pos/screen-header";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Staff — POSpro" },
      { name: "description", content: "Manage staff and shifts." },
    ],
  }),
  component: StaffPage,
});

function StaffPage() {
  const onShift = staff.filter((s) => s.status === "on").length;
  return (
    <div className="min-h-screen bg-muted/40 pb-8">
      <ScreenHeader
        title="Staff"
        back="/profile"
        right={
          <button className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-white shadow-crimson">
            <Plus className="size-4" />
          </button>
        }
      />

      <div className="px-5">
        <h1 className="font-serif text-3xl tracking-tight">Team</h1>
        <p className="mt-1 text-sm text-muted-foreground">{onShift} on shift · {staff.length} total</p>
      </div>

      <div className="mt-5 space-y-2 px-5">
        {staff.map((s) => (
          <div key={s.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="relative">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-white">
                {s.name.split(" ").map((p) => p[0]).join("")}
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-card ${s.status === "on" ? "bg-success" : "bg-muted-foreground"}`}
              />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{s.name}</div>
              <div className="text-[11px] text-muted-foreground">{s.role}</div>
              <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                <Clock className="size-3" /> {s.shift}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">{fmt(s.sales)}</div>
              <div className="text-[10px] text-muted-foreground">today</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
