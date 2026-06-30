import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Hexagon, Sparkles, ArrowRight } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "POSpro — Premium Point of Sale" },
      { name: "description", content: "Modern, premium mobile Point of Sale for retail, café, and restaurants." },
    ],
  }),
  component: Splash,
});

function Splash() {
  const nav = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => nav({ to: "/login" }), 2200);
    return () => clearTimeout(t);
  }, [nav]);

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

      <div className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2">
        <div className="flex items-center gap-2 text-[11px] text-white/80">
          <Sparkles className="size-3.5" />
          <span>Preparing your storefront…</span>
        </div>
        <div className="mt-3 h-1 w-44 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-white" />
        </div>
      </div>

      <Link
        to="/login"
        className="absolute bottom-8 left-1/2 z-10 inline-flex h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-white/15 px-6 text-xs font-semibold text-white backdrop-blur active:scale-95"
      >
        Skip <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}
