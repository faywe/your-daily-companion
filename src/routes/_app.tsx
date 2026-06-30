import { createFileRoute, Outlet } from "@tanstack/react-router";
import { BottomNav } from "@/components/pos/bottom-nav";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="relative min-h-screen bg-muted/40 pb-28">
      <Outlet />
      <BottomNav />
    </div>
  );
}
