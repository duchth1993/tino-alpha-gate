import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  BookOpen,
} from "lucide-react";
import { useState } from "react";
import {
  getCategoryBySlug,
  KNOWLEDGE_CATEGORIES,
  type Article,
  type Category,
} from "@/lib/knowledge-base";

export const Route = createFileRoute("/knowledge-base/$slug")({
  loader: ({ params }) => {
    const category = getCategoryBySlug(params.slug);
    if (!category) {
      throw notFound();
    }
    return { category };
  },
  head: ({ loaderData }) => {
    const category = loaderData?.category;
    const title = category
      ? `${category.title} · Knowledge Base · Tino Ha`
      : "Knowledge Base · Tino Ha";
    const description = category
      ? category.description
      : "Crypto trading knowledge hub by Tino Ha.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();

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
          <div className="flex items-center gap-3">
            <Link
              to="/knowledge-base"
              className="hidden items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/50 sm:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5 text-primary" />
              All Categories
            </Link>
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/50"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-primary" />
              Home
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-10 md:pt-24">
        <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
          <span className="h-px w-8 bg-gradient-gold" />
          Knowledge Base
        </div>
        <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
          {category.title.split(" & ").map((part: string, i: number, arr: string[]) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <span className="text-gradient-gold"> & </span>
              )}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {category.description}
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 pb-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {category.articles.map((article: Article, index: number) => (
              <ArticleCard
                key={article.title}
                article={article}
                index={index}
              />
            ))}

            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 p-8 backdrop-blur">
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-gold text-background">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-primary">
                    Mẹo từ Tino
                  </div>
                  <p className="mt-2 text-lg font-medium text-foreground">
                    “{category.tip}”
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card/40 p-6 backdrop-blur">
              <h3 className="font-display text-lg font-semibold text-foreground">
                More Categories
              </h3>
              <ul className="mt-4 space-y-2">
                {KNOWLEDGE_CATEGORIES.filter((c) => c.slug !== category.slug).map(
                  (c) => {
                    const Icon = c.icon;
                    return (
                      <li key={c.slug}>
                        <Link
                          to="/knowledge-base/$slug"
                          params={{ slug: c.slug }}
                          className="group flex items-center justify-between rounded-xl border border-transparent p-3 transition-all hover:border-primary/30 hover:bg-card"
                        >
                          <div className="flex items-center gap-3">
                            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-background">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="text-sm font-medium text-foreground">
                              {c.shortTitle}
                            </span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </Link>
                      </li>
                    );
                  }
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card/40 p-6 backdrop-blur">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Join the Community
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Daily alpha, airdrop opportunities, and unfiltered market takes.
              </p>
              <a
                href="https://t.me/superairdrop79"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5"
              >
                Join Telegram Group
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </aside>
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

function ArticleCard({
  article,
  index,
}: {
  article: Article;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-all hover:border-primary/50">
      <div className="p-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-primary/30 bg-primary/10 text-xs font-bold text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="text-xs uppercase tracking-widest text-primary">
            Guide
          </div>
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground">
          {article.title}
        </h3>
        <p className="mt-3 text-muted-foreground">{article.summary}</p>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-background transition-all hover:-translate-y-0.5"
        >
          {expanded ? "Show Less" : "Read More"}
          {expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          expanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border/60 bg-background/40 px-8 py-6">
          <ul className="space-y-3">
            {article.points.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
