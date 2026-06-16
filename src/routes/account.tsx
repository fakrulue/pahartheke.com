import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "My Account — Paharsutra" }] }),
  component: AccountPage,
});

function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <div className="rounded-xl border bg-card p-8 shadow-sm">
        <div className="mb-6 flex gap-2 rounded-full bg-muted p-1">
          <button onClick={() => setMode("signin")} className={`flex-1 rounded-full py-2 text-sm font-medium ${mode === "signin" ? "bg-background shadow" : ""}`}>Sign In</button>
          <button onClick={() => setMode("signup")} className={`flex-1 rounded-full py-2 text-sm font-medium ${mode === "signup" ? "bg-background shadow" : ""}`}>Create Account</button>
        </div>
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          {mode === "signup" && <input placeholder="Full name" className="w-full rounded border bg-background px-4 py-2.5 text-sm" />}
          <input type="email" placeholder="Email" className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
          <input type="password" placeholder="Password" className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
          <button className="w-full rounded-full bg-clay py-2.5 text-sm font-semibold text-primary-foreground">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-muted-foreground">By continuing you agree to our Terms &amp; Privacy.</p>
      </div>
    </div>
  );
}
