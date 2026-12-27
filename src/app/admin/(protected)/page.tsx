import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut, ShieldCheck } from "lucide-react";
import { getPortfolio } from "@/lib/portfolio-store";
import { logoutAction } from "../actions";
import { AdminEditor } from "./admin-editor";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function AdminDashboardPage() {
  const content = await getPortfolio();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card font-display text-sm font-semibold text-foreground">
              {content.profile.initials}
            </span>
            <div className="leading-none">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                Portfolio admin
              </p>
              <p className="mt-1.5 font-display text-sm font-medium tracking-tight text-foreground">
                {content.profile.shortName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-border/70 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground md:inline-flex">
              <ShieldCheck
                size={12}
                aria-hidden="true"
                className="text-success"
              />
              Signed in
            </span>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent/50 sm:inline-flex"
            >
              View site
              <ExternalLink size={12} aria-hidden="true" />
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
              >
                Log out
                <LogOut size={12} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </header>

      <AdminEditor initialContent={content} />
    </div>
  );
}
