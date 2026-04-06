import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ThemeToggle } from "@/components/dashboard/theme-toggle";
import {
  Link2,
  LayoutGrid,
  ImageIcon,
  Moon,
  Share2,
  GripVertical,
  GitBranch,
  MessageSquare,
  Camera,
  ArrowRight,
  TreePine,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function Page() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Nav ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <TreePine className="h-4 w-4" />
            BioTree
          </div>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 pb-24 pt-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Free to use · No credit card
        </div>

        <h1 className="mx-auto mb-5 max-w-3xl text-balance text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          One link.{" "}
          <span className="text-muted-foreground">Everything you are.</span>
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
          BioTree gives you a beautiful, minimal profile page for all your links
          — personalized, categorized, and shareable with a single URL.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/signup"
            className={cn(buttonVariants({ size: "lg" }), "gap-2")}
          >
            Create your BioTree
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" })
            )}
          >
            Sign in
          </Link>
        </div>

        {/* ── Device showcase: Phone | Laptop | Tablet ── */}
        <div aria-hidden="true" className="mt-20 flex items-end justify-center">

          {/* ── Phone (left) ── */}
          <div className="relative z-20 shrink-0 -mr-8 w-[130px] overflow-hidden rounded-[2.25rem] border-[4px] border-foreground/10 bg-background shadow-2xl ring-1 ring-black/5 dark:ring-white/5">
            {/* Notch */}
            <div className="flex h-7 items-center justify-center bg-foreground/5">
              <div className="h-1.5 w-14 rounded-full bg-foreground/20" />
            </div>
            {/* Screen content */}
            <div className="flex flex-col items-center gap-2 px-3 py-5">
              <div className="flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-base font-bold text-white shadow-md">
                A
              </div>
              <div className="text-center">
                <p className="text-[11px] font-semibold">Alex Chen</p>
                <p className="text-[9px] text-muted-foreground">Designer &amp; dev</p>
              </div>
              <div className="w-full space-y-1.5 pt-1">
                {["Portfolio", "GitHub", "Design Work"].map((label) => (
                  <div key={label} className="flex h-8 items-center justify-center rounded-md border bg-background text-[9px] font-medium">
                    {label}
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5 pt-1">
                {[GitBranch, MessageSquare, Camera].map((Icon, i) => (
                  <div key={i} className="flex h-7 w-7 items-center justify-center rounded-full border bg-background">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                ))}
              </div>
            </div>
            {/* Home indicator */}
            <div className="flex h-5 items-center justify-center bg-foreground/5">
              <div className="h-1 w-14 rounded-full bg-foreground/20" />
            </div>
          </div>

          {/* ── Laptop (center) ── */}
          <div className="relative z-10 hidden shrink-0 flex-col lg:flex">
            {/* Screen */}
            <div className="w-[600px] overflow-hidden rounded-t-xl border-2 border-b border-foreground/10 bg-background shadow-2xl ring-1 ring-black/5 dark:ring-white/5">
              {/* Browser chrome */}
              <div className="flex h-9 shrink-0 items-center gap-2 border-b border-border bg-muted/60 px-3">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                  <div className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                  <div className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                </div>
                <div className="flex h-5 flex-1 items-center justify-center rounded-full bg-background/70 px-3">
                  <span className="font-mono text-[9px] text-muted-foreground">biotree.app/dashboard</span>
                </div>
              </div>

              {/* Dashboard skeleton */}
              <div className="flex h-[280px] gap-3 p-4">
                {/* Left: form cards */}
                <div className="flex flex-1 flex-col gap-2.5 overflow-hidden">
                  {/* Avatar */}
                  <div className="rounded-lg border bg-card p-3 shadow-xs">
                    <div className="mb-2 h-1.5 w-10 rounded bg-muted" />
                    <div className="flex items-center gap-2.5">
                      <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />
                      <div className="h-7 flex-1 rounded-md border bg-background" />
                    </div>
                  </div>
                  {/* Profile */}
                  <div className="rounded-lg border bg-card p-3 shadow-xs">
                    <div className="mb-2 h-1.5 w-12 rounded bg-muted" />
                    <div className="space-y-2">
                      <div className="h-6 rounded border bg-background" />
                      <div className="h-11 rounded border bg-background" />
                    </div>
                  </div>
                  {/* Links */}
                  <div className="flex-1 rounded-lg border bg-card p-3 shadow-xs">
                    <div className="mb-2 h-1.5 w-9 rounded bg-muted" />
                    <div className="space-y-2">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="flex h-7 items-center gap-2 rounded border bg-background px-2.5">
                          <div className="h-2 w-2 rounded-sm bg-muted/60" />
                          <div className="h-1.5 w-20 rounded bg-muted/60" />
                          <div className="ml-auto h-2 w-2 rounded bg-muted/60" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: preview panel */}
                <div className="flex w-[130px] shrink-0 flex-col items-center gap-2 border-l border-border pl-4">
                  <span className="text-[7px] font-semibold uppercase tracking-widest text-muted-foreground">Preview</span>
                  <div className="w-full overflow-hidden rounded-[1.75rem] border-2 border-foreground/10 bg-background">
                    <div className="h-3 bg-foreground/5" />
                    <div className="flex flex-col items-center gap-1.5 px-2.5 py-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600" />
                      <div className="h-1.5 w-12 rounded bg-muted" />
                      <div className="h-1 w-16 rounded bg-muted/60" />
                      <div className="mt-2 w-full space-y-1">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="h-5 w-full rounded-md border bg-muted/20" />
                        ))}
                      </div>
                      <div className="mt-1.5 flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="h-4 w-4 rounded-full border bg-background" />
                        ))}
                      </div>
                    </div>
                    <div className="h-2.5 bg-foreground/5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop hinge */}
            <div className="mx-auto h-[3px] w-[98%] bg-foreground/10" />
            {/* Laptop base / palm rest */}
            <div className="mx-auto flex h-5 w-[106%] items-center justify-center rounded-b-xl border border-t-0 border-foreground/8 bg-muted/50 shadow-md">
              <div className="h-1 w-16 rounded-full bg-foreground/10" />
            </div>
          </div>

          {/* ── Tablet (right) ── */}
          <div className="relative z-0 hidden shrink-0 -ml-8 flex-col overflow-hidden rounded-[2rem] border-[6px] border-foreground/10 bg-background shadow-xl ring-1 ring-black/5 dark:ring-white/5 md:flex md:w-[185px]">
            {/* Camera dot */}
            <div className="flex h-5 items-center justify-center bg-foreground/5">
              <div className="h-2 w-2 rounded-full bg-foreground/20" />
            </div>
            {/* Profile content */}
            <div className="flex flex-col items-center gap-2.5 px-4 py-6">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 shadow-sm" />
              <div className="text-center">
                <p className="text-[11px] font-semibold">Alex Chen</p>
                <p className="text-[9px] text-muted-foreground">Designer &amp; developer</p>
              </div>
              <div className="w-full space-y-2 pt-1">
                {["Portfolio", "GitHub", "Design Work"].map((label) => (
                  <div key={label} className="flex h-8 items-center justify-center rounded-md border bg-background text-[9px] text-muted-foreground">
                    {label}
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-1.5">
                {[GitBranch, MessageSquare, Camera].map((Icon, i) => (
                  <div key={i} className="flex h-7 w-7 items-center justify-center rounded-full border bg-background">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                ))}
              </div>
            </div>
            {/* Home indicator */}
            <div className="flex h-5 items-center justify-center bg-foreground/5">
              <div className="h-1 w-16 rounded-full bg-foreground/20" />
            </div>
          </div>

        </div>
      </section>

      {/* ── Features Bento ───────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Everything you need
        </p>
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Built for creators who value simplicity
        </h2>

        <div className="grid auto-rows-[180px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {/* Card 1 — 2×1: Custom URL */}
          <div className="group relative col-span-1 overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-md sm:col-span-2">
            <Link2 className="mb-3 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <h3 className="mb-1 font-semibold">Your URL, your brand</h3>
            <p className="text-sm text-muted-foreground">
              Claim a clean, memorable link at{" "}
              <span className="font-mono text-foreground">biotree.app/you</span>
              {" "}and share it everywhere.
            </p>
            <div className="absolute bottom-4 right-5 rounded-full border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground opacity-60 transition-opacity group-hover:opacity-100">
              biotree.app/<span className="text-foreground">you</span>
            </div>
          </div>

          {/* Card 2 — 1×1: Dark mode */}
          <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-md">
            <Moon className="mb-3 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <h3 className="mb-1 font-semibold">Dark mode</h3>
            <p className="text-sm text-muted-foreground">
              Auto-adapts to your visitor&apos;s system preference.
            </p>
          </div>

          {/* Card 3 — 1×1: Social icons */}
          <div className="group overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-md">
            <Share2 className="mb-3 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <h3 className="mb-1 font-semibold">Social icon row</h3>
            <p className="text-sm text-muted-foreground">
              GitHub, Twitter, Instagram and more — as sleek icon buttons.
            </p>
          </div>

          {/* Card 4 — 1×1: Reorder */}
          <div className="group overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-md">
            <GripVertical className="mb-3 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <h3 className="mb-1 font-semibold">Drag to reorder</h3>
            <p className="text-sm text-muted-foreground">
              Rearrange your links with a simple drag — no save button needed.
            </p>
          </div>

          {/* Card 5 — 1×1: Categories */}
          <div className="group overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-md">
            <LayoutGrid className="mb-3 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <h3 className="mb-1 font-semibold">Link categories</h3>
            <p className="text-sm text-muted-foreground">
              Group links under custom labels — Work, Social, Projects.
            </p>
          </div>

          {/* Card 6 — 2×1: Background image */}
          <div className="group relative col-span-1 overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-md sm:col-span-2">
            <ImageIcon className="mb-3 h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            <h3 className="mb-1 font-semibold">Background images</h3>
            <p className="max-w-xs text-sm text-muted-foreground">
              Upload a custom background that gives your page a personal, distinctive feel.
            </p>
            {/* Decorative gradient */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-emerald-500/10 to-transparent transition-opacity group-hover:from-emerald-500/20" />
          </div>

        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────── */}
      <section className="border-t border-border/60 bg-muted/40 py-24">
        <div className="mx-auto max-w-5xl px-4">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Get up in minutes
          </p>
          <h2 className="mb-14 text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Three steps to live
          </h2>

          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Sign up",
                description:
                  "Create a free account and claim your unique username — it&apos;s yours forever.",
              },
              {
                step: "02",
                title: "Customize",
                description:
                  "Add your links, upload an avatar, set a background, and organize by category.",
              },
              {
                step: "03",
                title: "Share",
                description:
                  "Drop your BioTree URL everywhere — social bios, email signatures, business cards.",
              },
            ].map(({ step, title, description }) => (
              <div key={step} className="flex flex-col gap-3">
                <span className="font-mono text-3xl font-bold text-foreground/10">
                  {step}
                </span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 py-28 text-center">
        <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Your audience is waiting.
        </h2>
        <p className="mb-10 text-base text-muted-foreground">
          Free forever. No credit card. Live in under two minutes.
        </p>
        <Link
          href="/signup"
          className={cn(buttonVariants({ size: "lg" }), "gap-2")}
        >
          Create your BioTree
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <TreePine className="h-4 w-4" />
            BioTree
          </div>
          <p className="text-xs text-muted-foreground">
            Built with Next.js &amp; Supabase
          </p>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/login" className="transition-colors hover:text-foreground">
              Sign in
            </Link>
            <Link href="/signup" className="transition-colors hover:text-foreground">
              Sign up
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
