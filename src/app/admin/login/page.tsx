import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, ShieldCheck } from "lucide-react";
import { isAdminConfigured, isAuthenticated } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function AdminLoginPage() {
  if (await isAuthenticated()) {
    redirect("/admin");
  }

  const configured = isAdminConfigured();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]" />
        <div className="mask-fade bg-grid absolute inset-0 opacity-30" />
      </div>

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft
            size={13}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back to portfolio
        </Link>

        <div className="mt-8 rounded-3xl border border-border/70 bg-card/50 p-7 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-9">
          <div className="flex items-center justify-between gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
              <ShieldCheck size={20} aria-hidden="true" />
            </span>
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-success" />
              Protected area
            </span>
          </div>

          <h1 className="mt-7 font-display text-3xl font-medium leading-tight tracking-[-0.03em] text-foreground">
            Sign in to edit your site.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            This is the content studio for the portfolio. Enter the admin
            password to update every section without touching code.
          </p>

          {configured ? (
            <LoginForm />
          ) : (
            <div className="mt-7 rounded-2xl border border-amber-400/30 bg-amber-400/[0.08] p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-amber-300"
                />
                <div>
                  <p className="text-sm font-medium text-amber-200">
                    Admin is not configured yet.
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-amber-200/80">
                    Add <code className="font-mono">ADMIN_PASSWORD</code> and{" "}
                    <code className="font-mono">AUTH_SECRET</code> to{" "}
                    <code className="font-mono">.env.local</code>, then restart
                    the dev server.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
          Content stays on this server · no external CMS
        </p>
      </div>
    </main>
  );
}
