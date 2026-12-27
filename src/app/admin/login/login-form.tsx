"use client";

import { useState } from "react";
import { useActionState } from "react";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { loginAction } from "../actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, null);
  const [visible, setVisible] = useState(false);

  return (
    <form action={formAction} className="mt-7 space-y-4">
      <div>
        <label
          htmlFor="password"
          className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          Admin password
        </label>
        <div className="relative mt-2">
          <input
            id="password"
            name="password"
            type={visible ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-describedby={state?.error ? "login-error" : undefined}
            className="w-full rounded-xl border border-border/80 bg-background/60 px-3.5 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground/40 transition-colors focus:border-accent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
          >
            {visible ? (
              <EyeOff size={15} aria-hidden="true" />
            ) : (
              <Eye size={15} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {state?.error ? (
        <p
          id="login-error"
          role="alert"
          className="rounded-xl border border-red-400/30 bg-red-400/[0.08] px-3.5 py-3 text-xs leading-relaxed text-red-200"
        >
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_32px_rgba(91,140,255,0.3)] disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <Loader2 size={14} className="animate-spin" aria-hidden="true" />
        ) : (
          <LogIn size={14} aria-hidden="true" />
        )}
        {pending ? "Checking…" : "Sign in"}
      </button>

      <p className="text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
        Sessions expire after 8 hours
      </p>
    </form>
  );
}
