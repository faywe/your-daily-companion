import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

export function ScreenHeader({
  title,
  subtitle,
  back,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  right?: ReactNode;
}) {
  return (
    <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 pt-12 pb-2">
      {back ? (
        <Link to={back} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card">
          <ChevronLeft className="size-4" />
        </Link>
      ) : (
        <span className="h-10 w-10" />
      )}
      <div className="min-w-0 text-center">
        <div className="truncate text-sm font-semibold">{title}</div>
        {subtitle && <div className="truncate text-[10px] uppercase tracking-widest text-muted-foreground">{subtitle}</div>}
      </div>
      <div className="flex shrink-0 items-center gap-2">{right ?? <span className="h-10 w-10" />}</div>
    </header>
  );
}
