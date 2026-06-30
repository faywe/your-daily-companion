import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Hexagon, Eye, EyeOff, ArrowRight, Check, Fingerprint } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — POSpro" },
      { name: "description", content: "Sign in to your POSpro account." },
    ],
  }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [show, setShow] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background px-6 pb-8 pt-12">
      <div className="text-center text-sm font-semibold">Sign In</div>

      <div className="mt-8 flex flex-col items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary shadow-crimson">
          <Hexagon className="size-8 text-white" strokeWidth={1.8} />
        </div>
        <h2 className="mt-6 font-serif text-4xl tracking-tight">Welcome back</h2>
        <p className="mt-1 text-sm text-muted-foreground">Sign in to continue to POSpro</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          nav({ to: "/store-select" });
        }}
        className="mt-8 space-y-4"
      >
        <Field label="Email">
          <input
            type="email"
            defaultValue="hello@shaidulstore.com"
            className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </Field>
        <Field label="Password">
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              defaultValue="supersecret"
              className="h-12 w-full rounded-xl border border-border bg-card px-4 pr-11 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground">
            <span className="grid h-4 w-4 place-items-center rounded-[5px] bg-primary">
              <Check className="size-3 text-white" />
            </span>
            Remember me
          </label>
          <a className="font-semibold text-primary">Forgot password?</a>
        </div>

        <button
          type="submit"
          className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary text-sm font-semibold text-white shadow-crimson active:scale-[0.98]"
        >
          Sign In <ArrowRight className="size-4" />
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
        <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <button className="h-11 rounded-xl border border-border bg-card text-xs font-semibold">Apple</button>
        <button className="h-11 rounded-xl border border-border bg-card text-xs font-semibold">Google</button>
        <button className="grid h-11 place-items-center rounded-xl border border-border bg-card">
          <Fingerprint className="size-4" />
        </button>
      </div>

      <p className="mt-auto pt-8 text-center text-xs text-muted-foreground">
        Don't have an account? <Link to="/login" className="font-semibold text-primary">Sign Up</Link>
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
