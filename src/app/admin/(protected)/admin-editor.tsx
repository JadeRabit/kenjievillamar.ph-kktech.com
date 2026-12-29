"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useActionState,
  type Dispatch,
  type SetStateAction,
} from "react";
import {
  AlertTriangle,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDot,
  FileText,
  FolderKanban,
  Layers,
  Loader2,
  Mail,
  PanelBottom,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  UserRound,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Portfolio } from "@/lib/portfolio-schema";
import { savePortfolioAction, type SaveState } from "@/app/admin/actions";
import {
  AboutPanel,
  ContactPanel,
  ExperiencePanel,
  FooterPanel,
  HeroPanel,
  ProfilePanel,
  ProjectsPanel,
  SeoPanel,
  ServicesPanel,
  SkillsPanel,
} from "./panels";

const initialState: SaveState = { status: "idle" };

const tabs = [
  {
    id: "profile",
    label: "Profile",
    icon: UserRound,
    description: "Your identity, contact details, social links, and menu.",
  },
  {
    id: "hero",
    label: "Hero",
    icon: Sparkles,
    description: "The opening statement, buttons, stats, and tech marquee.",
  },
  {
    id: "about",
    label: "About",
    icon: FileText,
    description: "The manifesto, profile card, focus, toolbox, and currently.",
  },
  {
    id: "skills",
    label: "Skills",
    icon: Wrench,
    description: "The toolkit list and the extra capability tags.",
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderKanban,
    description: "Selected work, themes, technologies, and project links.",
  },
  {
    id: "experience",
    label: "Experience",
    icon: BriefcaseBusiness,
    description: "The journey timeline, roles, and education.",
  },
  {
    id: "services",
    label: "Services",
    icon: Layers,
    description: "Service cards, page copy, pricing groups, and packages.",
  },
  {
    id: "contact",
    label: "Contact",
    icon: Mail,
    description: "Availability, form copy, and success state.",
  },
  {
    id: "footer",
    label: "Footer",
    icon: PanelBottom,
    description: "The closing copy, menu, socials, and credit line.",
  },
  {
    id: "seo",
    label: "SEO",
    icon: Search,
    description: "Browser tab title, meta description, and keywords.",
  },
] as const satisfies readonly {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
}[];

type TabId = (typeof tabs)[number]["id"];

function Panel({
  tab,
  content,
  setContent,
}: {
  tab: TabId;
  content: Portfolio;
  setContent: Dispatch<SetStateAction<Portfolio>>;
}) {
  switch (tab) {
    case "profile":
      return <ProfilePanel content={content} setContent={setContent} />;
    case "hero":
      return <HeroPanel content={content} setContent={setContent} />;
    case "about":
      return <AboutPanel content={content} setContent={setContent} />;
    case "skills":
      return <SkillsPanel content={content} setContent={setContent} />;
    case "projects":
      return <ProjectsPanel content={content} setContent={setContent} />;
    case "experience":
      return <ExperiencePanel content={content} setContent={setContent} />;
    case "services":
      return <ServicesPanel content={content} setContent={setContent} />;
    case "contact":
      return <ContactPanel content={content} setContent={setContent} />;
    case "footer":
      return <FooterPanel content={content} setContent={setContent} />;
    case "seo":
      return <SeoPanel content={content} setContent={setContent} />;
  }
}

export function AdminEditor({
  initialContent,
}: {
  initialContent: Portfolio;
}) {
  const [content, setContent] = useState(initialContent);
  const [baseline, setBaseline] = useState(initialContent);
  const [tab, setTab] = useState<TabId>("profile");
  const [showIssues, setShowIssues] = useState(false);
  const [state, formAction, pending] = useActionState(
    savePortfolioAction,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const issuesRef = useRef<HTMLDivElement>(null);
  const latestContent = useRef(content);

  const activeTab = tabs.find((item) => item.id === tab) ?? tabs[0];

  useEffect(() => {
    latestContent.current = content;
  }, [content]);

  useEffect(() => {
    if (state.status === "success") {
      setBaseline(latestContent.current);
    }

    setShowIssues(state.status === "error");

    if (state.status === "error") {
      issuesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state]);

  const dirty = useMemo(
    () => JSON.stringify(content) !== JSON.stringify(baseline),
    [content, baseline],
  );

  useEffect(() => {
    if (!dirty) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        formRef.current?.requestSubmit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const counts: Partial<Record<TabId, number>> = {
    skills: content.skills.items.length,
    projects: content.projects.items.length,
    experience: content.experience.items.length,
    services: content.services.items.length,
  };

  const selectTab = (nextTab: TabId) => {
    setTab(nextTab);
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0 });
    }
  };

  const discardChanges = () => {
    setContent(baseline);
    setShowIssues(false);
  };

  const statusText = pending
    ? "Saving changes…"
    : dirty
      ? "Unsaved changes"
      : state.status === "success"
        ? state.message ?? "Saved"
        : state.status === "error"
          ? "Save failed"
          : "All changes saved";

  const StatusIcon = pending
    ? Loader2
    : dirty
      ? CircleDot
      : state.status === "error"
        ? AlertTriangle
        : CheckCircle2;

  return (
    <form ref={formRef} action={formAction}>
      <input
        type="hidden"
        name="payload"
        value={JSON.stringify(content)}
        readOnly
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 lg:flex-row lg:gap-8">
        <aside className="lg:w-[232px] lg:shrink-0">
          <div className="lg:sticky lg:top-[92px]">
            <nav
              aria-label="Editor sections"
              className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {tabs.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === tab;
                const count = counts[item.id];

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-colors lg:w-full ${
                      isActive
                        ? "bg-white/[0.07] text-foreground"
                        : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground"
                    }`}
                  >
                    <Icon
                      size={15}
                      aria-hidden="true"
                      className={isActive ? "text-accent" : ""}
                    />
                    <span>{item.label}</span>
                    {typeof count === "number" ? (
                      <span className="ml-auto hidden font-mono text-[9px] text-muted-foreground/60 lg:inline">
                        {count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 hidden rounded-2xl border border-border/70 bg-card/30 p-4 lg:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Where it saves
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground/80">
                Changes are saved to{" "}
                <code className="rounded bg-background/70 px-1 py-0.5 font-mono text-[10px] text-foreground/80">
                  Supabase
                </code>{" "}
                and appear on the public site immediately.
              </p>
              <p className="mt-3 border-t border-border/60 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                Ctrl / ⌘ + S to save
              </p>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-6 flex flex-col gap-2 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent">
                Content editor
              </p>
              <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-foreground md:text-4xl">
                {activeTab.label}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {activeTab.description}
              </p>
            </div>
            <p
              className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
                dirty ? "text-accent" : "text-muted-foreground/60"
              }`}
            >
              {dirty ? "Draft · not saved" : "Saved"}
            </p>
          </div>

          {showIssues && state.status === "error" ? (
            <div
              ref={issuesRef}
              role="alert"
              className="mb-5 rounded-2xl border border-red-400/30 bg-red-400/[0.08] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-red-200">
                    {state.message}
                  </p>
                  {state.issues && state.issues.length > 0 ? (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-red-200/80">
                      {state.issues.map((issue, index) => (
                        <li key={`${issue}-${index}`}>{issue}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => setShowIssues(false)}
                  aria-label="Dismiss errors"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-red-400/30 text-red-200/80 transition-colors hover:text-red-100"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          <Panel tab={tab} content={content} setContent={setContent} />

          <div className="pb-32" />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="status"
            aria-live="polite"
            className={`flex items-center gap-2.5 text-xs ${
              state.status === "error" && !pending
                ? "text-red-300"
                : "text-muted-foreground"
            }`}
          >
            <StatusIcon
              size={15}
              aria-hidden="true"
              className={`${pending ? "animate-spin" : ""} ${
                !pending && !dirty && state.status !== "error"
                  ? "text-success"
                  : ""
              }`}
            />
            <span>{statusText}</span>
            {!pending && dirty ? (
              <span className="hidden sm:inline">
                · press Ctrl/⌘ + S to save
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={discardChanges}
              disabled={!dirty || pending}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={12} aria-hidden="true" />
              Discard
            </button>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_28px_rgba(91,140,255,0.3)] disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? (
                <Loader2 size={13} className="animate-spin" aria-hidden="true" />
              ) : (
                <Save size={13} aria-hidden="true" />
              )}
              {pending ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
