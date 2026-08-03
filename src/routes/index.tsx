import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/tino-hero.jpg";
import {
  ArrowUpRight,
  Github,
  Send,
  Mail,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Users,
  MessageCircle,
  Bot,
  Search,
  Shield,
  Brain,
  Zap,
  ChevronRight,
} from "lucide-react";
import { FileText, Download } from "lucide-react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import cvAsset from "@/assets/tino-ha-cv.pdf.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#agent", label: "Tino Agent" },
  { href: "/agent-chat", label: "Agent Chat", internal: true as const },
  { href: "/portfolio", label: "Creator Portfolio", internal: true as const },
  { href: "/knowledge-base", label: "Knowledge Base", internal: true as const },
  { href: "#community", label: "Community" },
  { href: "#contact", label: "Contact" },
];

const PROJECTS = [
  {
    name: "Atlas Sovereign Voyager",
    tag: "On-chain Explorer",
    desc: "A sovereign-grade voyage across the chain — built for traders who read blocks like maps.",
    live: "https://atlas-sovereign-voyager.lovable.app/",
    github: "https://github.com/duchth1993",
  },
  {
    name: "NeuraPay Flow",
    tag: "Payments · DeFi",
    desc: "A neural payment flow interface exploring frictionless on-chain settlement UX.",
    live: "https://neurapay-flow.vercel.app/",
    github: "https://github.com/duchth1993",
  },
];

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <BackgroundFX />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <TinoAgent />
      <Community />
      <Contact />
      <Footer />
    </div>
  );
}

function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#FFAA00]/10 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px]" />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-gold text-background font-bold shadow-[0_0_20px_-4px_rgba(255,200,0,0.6)]">
            T
          </span>
          <span className="font-display text-sm font-semibold tracking-wide">
            TINO<span className="text-gradient-gold">.HA</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) =>
            "internal" in n ? (
              <Link
                key={n.href}
                to={n.href}
                className="group relative text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ) : (
              <a
                key={n.href}
                href={n.href}
                className="group relative text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-gold transition-all duration-300 group-hover:w-full" />
              </a>
            )
          )}
        </nav>
        <a
          href="https://t.me/superairdrop79"
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary transition-all hover:bg-primary/10 hover:shadow-[0_0_20px_-4px_rgba(255,200,0,0.6)] md:inline-flex"
        >
          <Send className="h-3.5 w-3.5" />
          Telegram
        </a>
        <button
          type="button"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {NAV.map((n) =>
              "internal" in n ? (
                <Link
                  key={n.href}
                  to={n.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/30 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {n.label}
                </Link>
              ) : (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/30 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {n.label}
                </a>
              )
            )}
            <a
              href="https://t.me/superairdrop79"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-2.5 text-xs font-medium text-primary"
            >
              <Send className="h-3.5 w-3.5" />
              Telegram
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Live on-chain · Saigon
          </div>

          <h1 className="font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            <span className="text-gradient-gold">Tino</span>
            <br />
            <span className="text-foreground">Ha.</span>
          </h1>

          <p className="mt-6 max-w-md font-display text-lg text-muted-foreground md:text-xl">
            From Saigon streets to the global chain.
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.3em] text-primary/80">
            Crypto Trader · Content Creator · Alpha Hunter
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_45px_-4px_rgba(255,200,0,0.9)]"
            >
              View My Journey
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://t.me/superairdrop79"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-primary/50 hover:bg-card"
            >
              <Send className="h-4 w-4 text-primary" />
              Join Telegram
            </a>
          </div>

          <div className="mt-14 grid max-w-md grid-cols-3 gap-4 border-t border-border/60 pt-6">
            <Stat icon={<TrendingUp className="h-4 w-4" />} label="Years Trading" value="5+" />
            <Stat icon={<Sparkles className="h-4 w-4" />} label="Alpha Calls" value="200+" />
            <Stat icon={<Users className="h-4 w-4" />} label="Community" value="10K+" />
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-gold opacity-30 blur-2xl animate-gold-pulse" />
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-primary/30 bg-card">
              <img
                src={heroImg}
                alt="Tino Ha portrait"
                width={1024}
                height={1280}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-primary/30 bg-background/70 px-4 py-3 backdrop-blur-xl">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Signal</div>
                  <div className="font-display text-sm font-semibold text-foreground">Alpha · Active</div>
                </div>
                <div className="font-display text-lg font-bold text-gradient-gold">+ 42.7%</div>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-[10px] uppercase tracking-widest text-primary backdrop-blur">
              @ninoki130593
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-primary">{icon}</div>
      <div className="mt-1 font-display text-2xl font-bold text-foreground">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: React.ReactNode }) {
  return (
    <div className="mb-14 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
        <span className="h-px w-8 bg-gradient-gold" />
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        eyebrow="About"
        title={
          <>
            Independent trader. <span className="text-gradient-gold">Honest alpha.</span>
          </>
        }
      />
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3 space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm Tino — an independent crypto trader based in Saigon. I move through
            markets the way I move through the city: awake, unfiltered, and always
            hunting for the next signal.
          </p>
          <p>
            I share honest alpha, trading frameworks, and the real playbook behind
            airdrops and on-chain plays. No pumps. No promises. Just what I'd tell
            a friend at 3am when the charts start moving.
          </p>
        </div>
        <div className="md:col-span-2 space-y-3">
          <SocialCard
            icon={<MessageCircle className="h-5 w-5" />}
            label="TikTok"
            handle="@ninoki130593"
            href="https://www.tiktok.com/@ninoki130593"
          />
          <SocialCard
            icon={<Github className="h-5 w-5" />}
            label="GitHub"
            handle="duchth1993"
            href="https://github.com/duchth1993"
          />
          <SocialCard
            icon={<Mail className="h-5 w-5" />}
            label="Email"
            handle="duchth1993@gmail.com"
            href="mailto:duchth1993@gmail.com"
          />
          <div className="rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Curriculum Vitae
                </div>
                <div className="text-sm font-medium text-foreground">Tino Ha · CV (PDF)</div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <a
                href={cvAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-gold px-4 py-2 text-xs font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View CV
              </a>
              <a
                href={cvAsset.url}
                download="Tino-Ha-CV.pdf"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialCard({
  icon,
  label,
  handle,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  handle: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-xl border border-border bg-card/40 p-4 backdrop-blur transition-all hover:border-primary/50 hover:bg-card hover:shadow-[0_0_30px_-10px_rgba(255,200,0,0.5)]"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-background">
          {icon}
        </span>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
          <div className="text-sm font-medium text-foreground">{handle}</div>
        </div>
      </div>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
    </a>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        eyebrow="Projects"
        title={
          <>
            Built on the <span className="text-gradient-gold">chain.</span>
          </>
        }
      />
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <article
            key={p.name}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-8 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_60px_-20px_rgba(255,200,0,0.4)]"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="mb-6 flex items-start justify-between">
              <div className="text-[10px] uppercase tracking-widest text-primary">{p.tag}</div>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60 transition-all group-hover:border-primary/50 group-hover:bg-primary group-hover:text-background">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              {p.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-4 py-2 text-xs font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Live
              </a>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Github className="h-3.5 w-3.5" />
                View on GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TinoAgent() {
  return (
    <section id="agent" className="mx-auto max-w-6xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card/60 p-10 backdrop-blur md:p-16">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#FFAA00]/10 blur-[120px]" />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-gradient-gold" />
              AI Powered
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              Meet <span className="text-gradient-gold">Tino Agent.</span>
            </h2>
            <p className="mt-5 max-w-lg text-muted-foreground leading-relaxed">
              Tino Agent is your personal AI crypto companion that helps you analyze projects,
              find alpha, manage risk, and answer trading questions in real-time.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <AgentFeature icon={<Search className="h-5 w-5" />} title="Project Research Assistant" />
              <AgentFeature icon={<Zap className="h-5 w-5" />} title="Alpha Hunting Helper" />
              <AgentFeature icon={<Shield className="h-5 w-5" />} title="Risk Management Advisor" />
              <AgentFeature icon={<Brain className="h-5 w-5" />} title="Market Sentiment Analysis" />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/agent-chat"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5"
              >
                <Bot className="h-4 w-4" />
                Chat with Tino Agent
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-gold opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-background/80 shadow-2xl">
              <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-gold text-background">
                    <Bot className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display text-sm font-semibold text-foreground">Tino Agent</div>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      Online — Beta
                    </div>
                  </div>
                </div>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-medium text-primary">AI</span>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-tl-none border border-border bg-card/60 px-4 py-3 text-sm text-foreground">
                    Hey Tino — what should I look at before apeing into a new L2?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-none bg-gradient-gold px-4 py-3 text-sm font-medium text-background">
                    Good question. Start with: team背景, tokenomics, real users, and a 30-day unlock schedule. Want me to run a quick risk scan?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-tl-none border border-border bg-card/60 px-4 py-3 text-sm text-foreground">
                    Yes — and any alpha on upcoming testnets?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-none bg-gradient-gold px-4 py-3 text-sm font-medium text-background">
                    Scanning... I see 3 early-stage testnets with active grants and low competition. Dropping the shortlist now.
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-border/60 px-5 py-4">
                <input
                  readOnly
                  type="text"
                  placeholder="Ask Tino Agent anything..."
                  className="flex-1 rounded-full border border-border bg-background/60 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
                <button className="grid h-9 w-9 place-items-center rounded-full bg-gradient-gold text-background transition-transform hover:scale-105">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AgentFeature({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/40 p-3 transition-colors hover:border-primary/40">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-gold text-background">
        {icon}
      </span>
      <span className="text-sm font-medium text-foreground">{title}</span>
    </div>
  );
}

function Community() {
  return (
    <section id="community" className="mx-auto max-w-6xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card/60 p-10 backdrop-blur md:p-16">
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#FFAA00]/15 blur-3xl" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-gradient-gold" />
              Community
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              Join the <span className="text-gradient-gold">inner circle.</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Daily alpha, airdrop opportunities, and unfiltered market takes.
              This is where the real conversations happen.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="w-full rounded-2xl border border-primary/30 bg-background/60 p-6 backdrop-blur md:w-auto">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-gold text-background">
                  <Send className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Telegram</div>
                  <div className="font-display text-lg font-semibold">superairdrop79</div>
                </div>
              </div>
              <a
                href="https://t.me/superairdrop79"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5"
              >
                Join Telegram Group
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        eyebrow="Contact"
        title={
          <>
            Let's <span className="text-gradient-gold">connect.</span>
          </>
        }
      />
      <div className="grid gap-10 md:grid-cols-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 4000);
            (e.target as HTMLFormElement).reset();
          }}
          className="md:col-span-3 space-y-4 rounded-2xl border border-border bg-card/40 p-8 backdrop-blur"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@domain.com" />
          </div>
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="What's on your mind?"
              className="w-full resize-none rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5"
          >
            {sent ? "Message sent ✓" : "Send Message"}
            {!sent && <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
          </button>
        </form>

        <div className="md:col-span-2 space-y-3">
          <SocialCard
            icon={<Mail className="h-5 w-5" />}
            label="Email"
            handle="duchth1993@gmail.com"
            href="mailto:duchth1993@gmail.com"
          />
          <SocialCard
            icon={<Send className="h-5 w-5" />}
            label="Telegram"
            handle="t.me/superairdrop79"
            href="https://t.me/superairdrop79"
          />
          <SocialCard
            icon={<MessageCircle className="h-5 w-5" />}
            label="TikTok"
            handle="@ninoki130593"
            href="https://www.tiktok.com/@ninoki130593"
          />
          <SocialCard
            icon={<Github className="h-5 w-5" />}
            label="GitHub"
            handle="duchth1993"
            href="https://github.com/duchth1993"
          />
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        required
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 mt-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-gold text-background font-bold text-xs">
            T
          </span>
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Tino Ha. All rights reserved.
          </span>
        </div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
          Built in Saigon · Broadcasting on-chain
        </div>
      </div>
    </footer>
  );
}
