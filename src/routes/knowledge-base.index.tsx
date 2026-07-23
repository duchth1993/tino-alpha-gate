import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { KNOWLEDGE_CATEGORIES } from "@/lib/knowledge-base";

export const Route = createFileRoute("/knowledge-base/")({
  component: KnowledgeBaseIndex,
  head: () => ({
    meta: [
      { title: "Knowledge Base · Tino Ha" },
      {
        name: "description",
        content:
          "Crypto trading knowledge hub by Tino Ha — from basic trading to alpha hunting, risk management, and airdrop guides.",
      },
      {
        property: "og:title",
        content: "Knowledge Base · Tino Ha",
      },
      {
        property: "og:description",
        content:
          "Crypto trading knowledge hub by Tino Ha — from basic trading to alpha hunting, risk management, and airdrop guides.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function KnowledgeBaseIndex() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#FFAA00]/10 blur-[140px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/" className="group flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-gold text-background font-bold shadow-[0_0_20px_-4px_rgba(255,200,0,0.6)]">
              T
            </span>
            <span className="font-display text-sm font-semibold tracking-wide">
              TINO<span className="text-gradient-gold">.HA</span>
            </span>
          </Link>
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/50"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-primary" />
            Home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-10 md:pt-24">
        <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
          <span className="h-px w-8 bg-gradient-gold" />
          Knowledge Base
        </div>
        <h1 className="font-display text-5xl font-bold leading-[1] tracking-tight md:text-7xl">
          Level up your{" "}
          <span className="text-gradient-gold">trading game.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A curated learning hub built from years of trading, researching, and
          alpha hunting. No theory dumps — just practical frameworks that work
          on-chain.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 pb-24">
        <div className="mb-8 flex items-center gap-3">
          <GraduationCap className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Explore Categories
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.slug}
                to="/knowledge-base/$slug"
                params={{ slug: category.slug }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-8 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_60px_-20px_rgba(255,200,0,0.4)]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="mb-6 flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-background">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60 transition-all group-hover:border-primary/50 group-hover:bg-primary group-hover:text-background">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
                  {category.shortTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary">
                  <BookOpen className="h-3.5 w-3.5" />
                  {category.articles.length}{" "}
                  {category.articles.length === 1 ? "guide" : "guides"}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Tino Ha · Knowledge Base
        </div>
      </footer>
    </div>
  );
}
