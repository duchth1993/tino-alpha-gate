import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Play, ImageIcon } from "lucide-react";
import canton from "@/assets/canton-network.png.asset.json";
import tanssi from "@/assets/tanssi-bounty.png.asset.json";
import beacon from "@/assets/beacon-running.mp4.asset.json";
import clip1 from "@/assets/creator-clip-1.mp4.asset.json";
import clip5 from "@/assets/creator-clip-5.mp4.asset.json";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Creator Portfolio · Tino Ha" },
      { name: "description", content: "Visual work by Tino Ha — crypto content, on-chain explainers, and short-form video from Saigon." },
      { property: "og:title", content: "Creator Portfolio · Tino Ha" },
      { property: "og:description", content: "Visual work by Tino Ha — crypto content, on-chain explainers, and short-form video from Saigon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: canton.url },
      { name: "twitter:image", content: canton.url },
    ],
  }),
});

const IMAGES = [
  { src: canton.url, title: "Canton Network", subtitle: "The Internet of Finance" },
  { src: tanssi.url, title: "Tanssi · Appchain Spectrum", subtitle: "Builder Trade-Offs" },
];

const VIDEOS = [
  { src: beacon.url, title: "Why I Keep My Beacon Running" },
  { src: clip1.url, title: "Alpha Drop · No.1" },
  { src: clip5.url, title: "Alpha Drop · No.5" },
];

function Portfolio() {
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
          Creator Portfolio
        </div>
        <h1 className="font-display text-5xl font-bold leading-[1] tracking-tight md:text-7xl">
          Visuals from the <span className="text-gradient-gold">chain.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          A curated feed of on-chain explainers, alpha drops, and short-form
          video I've made as a creator. Every frame is my own work.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8 flex items-center gap-3">
          <ImageIcon className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold md:text-3xl">Graphics & Explainers</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {IMAGES.map((img) => (
            <figure
              key={img.src}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_60px_-20px_rgba(255,200,0,0.4)]"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-border/60 p-5">
                <div>
                  <div className="font-display text-lg font-semibold text-foreground">{img.title}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{img.subtitle}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 pb-24">
        <div className="mb-8 flex items-center gap-3">
          <Play className="h-5 w-5 text-primary" />
          <h2 className="font-display text-2xl font-bold md:text-3xl">Short-Form Video</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v) => (
            <figure
              key={v.src}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_60px_-20px_rgba(255,200,0,0.4)]"
            >
              <div className="aspect-[9/16] overflow-hidden bg-background">
                <video
                  src={v.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-border/60 p-4">
                <div className="font-display text-sm font-semibold text-foreground">{v.title}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Tino Ha · Creator Portfolio
        </div>
      </footer>
    </div>
  );
}