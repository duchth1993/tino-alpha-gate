import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bot,
  Brain,
  Coins,
  Cpu,
  Database,
  Layers3,
  LineChart,
  LoaderCircle,
  Radar,
  SearchCheck,
  Send,
  ShieldCheck,
  Sparkles,
  TimerReset,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/crypto-agent")({
  component: CryptoAgentPage,
});

const ARCHITECTURE = [
  {
    title: "Orchestrator",
    description: "Routes each request to the best specialist agent and coordinates the workflow.",
    icon: Workflow,
  },
  {
    title: "Market Data Agent",
    description: "Collects price feeds, volume, indicators, and trend context from exchange APIs.",
    icon: TrendingUp,
  },
  {
    title: "Sentiment Agent",
    description: "Monitors news, socials, and market mood to add context beyond the charts.",
    icon: Radar,
  },
  {
    title: "On-Chain Agent",
    description: "Tracks whale movements, flows, and wallet activity for early signal detection.",
    icon: SearchCheck,
  },
  {
    title: "Decision Engine",
    description: "Combines evidence from each agent into a structured analysis and recommendation.",
    icon: Brain,
  },
  {
    title: "Risk Guard",
    description: "Applies risk scoring, disclaimers, limits, and guardrails before any signal is surfaced.",
    icon: ShieldCheck,
  },
];

const STACK = [
  { title: "Runtime", body: "Python 3.11+ with LangGraph and LangChain for agent orchestration." },
  { title: "LLM", body: "OpenAI GPT-4o, Claude, or local Ollama for privacy-first experiments." },
  { title: "Data", body: "CCXT, Binance, CoinGecko, Etherscan, and Dune for market and on-chain context." },
  { title: "Infrastructure", body: "PostgreSQL, Redis, Docker, and Celery for caching, queues, and deployment." },
];

const ROADMAP = [
  {
    phase: "Phase 1",
    title: "Foundation",
    body: "Set up the project, connect exchange APIs, and deliver a working crypto Q&A experience.",
  },
  {
    phase: "Phase 2",
    title: "Data Agents",
    body: "Add technical signals, sentiment analysis, and on-chain monitoring to create richer context.",
  },
  {
    phase: "Phase 3",
    title: "Decision Layer",
    body: "Introduce orchestration, prompt design, RAG memory, and risk scoring for more grounded outputs.",
  },
  {
    phase: "Phase 4",
    title: "Production",
    body: "Ship chat interfaces, alerts, logging, paper trading, and monitoring for real-world use.",
  },
];

const PROMPT_SUGGESTIONS = [
  "Should I enter ETH now?",
  "What signals matter for a new L2 launch?",
  "Give me a risk-first view on SOL this week",
];

type CoinMetric = {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
};

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

type PricePoint = {
  time: string;
  price: number;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);
}

function buildMockChart(asset: CoinMetric | null): PricePoint[] {
  if (!asset) {
    return [
      { time: "09:00", price: 3500 },
      { time: "11:00", price: 3620 },
      { time: "13:00", price: 3580 },
      { time: "15:00", price: 3730 },
      { time: "17:00", price: 3685 },
      { time: "19:00", price: 3810 },
    ];
  }

  const base = asset.current_price;
  const drift = Math.max(20, asset.price_change_percentage_24h * 15);

  return [
    { time: "09:00", price: base - drift },
    { time: "11:00", price: base - drift / 2 },
    { time: "13:00", price: base + drift / 6 },
    { time: "15:00", price: base + drift / 3 },
    { time: "17:00", price: base + drift / 2 },
    { time: "19:00", price: base + drift / 4 },
  ];
}

function buildAssistantReply(asset: CoinMetric | null, query: string) {
  if (!asset) {
    return "I’m still syncing the latest market data. Try again in a moment.";
  }

  const change = asset.price_change_percentage_24h;
  const direction = change >= 0 ? "upward" : "cautious";
  const volume = formatCurrency(asset.total_volume);
  const marketCap = formatCurrency(asset.market_cap);
  const price = formatCurrency(asset.current_price);

  const intent = query.toLowerCase().includes("risk")
    ? `The risk frame for ${asset.name} is ${change >= 0 ? "manageable" : "more delicate"}, but I would keep sizing small and use a hard invalidation level.`
    : query.toLowerCase().includes("l2") || query.toLowerCase().includes("launch")
      ? `The narrative around ${asset.name} is still being shaped by ecosystem momentum, so I would prioritize product traction and wallet activity over hype.`
      : `The short-term setup is ${direction} and the latest market data is supporting a constructive read as long as volume remains healthy.`;

  return `I’m looking at ${asset.name} live. Right now the price is ${price}, with a ${change.toFixed(1)}% change over 24h. ${intent} 24h volume is ${volume} and market cap is ${marketCap}.`;
}

function CryptoAgentPage() {
  const [draft, setDraft] = useState("Should I enter ETH now?");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "I’m Tino Agent. I can synthesize live market data, on-chain context, and risk framing for BTC, ETH, and SOL.",
    },
  ]);
  const [isReplying, setIsReplying] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState("ethereum");
  const [marketData, setMarketData] = useState<CoinMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<PricePoint[]>([]);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [backendError, setBackendError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadMarketData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana&order=market_cap_desc&per_page=10&page=1&sparkline=false",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load crypto market data");
        }

        const payload = (await response.json()) as CoinMetric[];
        setMarketData(payload);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Live market data is temporarily unavailable.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadMarketData();
    return () => controller.abort();
  }, []);

  const selectedCoin = marketData.find((coin) => coin.id === selectedAsset) ?? marketData[0] ?? null;

  useEffect(() => {
    setChartData(buildMockChart(selectedCoin));
  }, [selectedCoin]);

  const sendMessage = async (query: string) => {
    const value = query.trim();
    if (!value) return;

    const userMessage: Message = { id: Date.now(), role: "user", content: value };
    setMessages((prev) => [...prev, userMessage]);
    setDraft(value);
    setIsReplying(true);

    try {
      const response = await fetch("/api/crypto-agent", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          query: value,
          apiKey: apiKeyInput.trim() || undefined,
          asset: selectedCoin,
          marketData,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      const reply = data.reply || buildAssistantReply(selectedCoin, value);
      setBackendError(data.error ?? null);
      if (data.error) {
        console.error("Crypto agent backend error:", data.error);
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "assistant", content: reply },
      ]);
    } catch {
      const fallbackReply = buildAssistantReply(selectedCoin, value);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 2, role: "assistant", content: fallbackReply },
      ]);
    } finally {
      setIsReplying(false);
    }
  };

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
            Back Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <section className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-card/60 p-8 backdrop-blur md:p-12">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FFAA00]/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
                <span className="h-px w-8 bg-gradient-gold" />
                Multi-Agent Crypto System
              </div>
              <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                An AI agent layer for <span className="text-gradient-gold">market analysis</span>, <span className="text-gradient-gold">research</span>, and <span className="text-gradient-gold">risk review</span>.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                The concept is a collaborative system where specialist agents work together to analyze prices, sentiment, on-chain activity, and risk before producing a grounded answer.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#architecture"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5"
                >
                  Explore architecture
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#roadmap"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/50"
                >
                  View roadmap
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-primary/30 bg-background/80 p-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-gold text-background">
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Live workflow</div>
                  <div className="font-display text-lg font-semibold text-foreground">Tino Agent OS</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="rounded-2xl border border-border bg-card/60 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Query: “Should I enter ETH now?”
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Market, sentiment, and on-chain signals are gathered in parallel before synthesis.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card/60 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    Guardrails: risk review enabled
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    The system adds disclaimers, position sizing context, and evidence-based framing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-background/80 p-8 shadow-[0_0_80px_-20px_rgba(255,200,0,0.35)] backdrop-blur md:p-10">
            <div className="absolute -left-10 top-10 h-36 w-36 rounded-full bg-primary/20 blur-3xl animate-glow-pulse" />
            <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-[#FFAA00]/15 blur-3xl animate-float-slow" />

            <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
                  <span className="h-px w-8 bg-gradient-gold" />
                  Live demo
                </div>
                <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">
                  Watch the agent <span className="text-gradient-gold">reason over live crypto data</span>.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  The interface now pulls real market values from CoinGecko and turns them into a chat-driven analysis experience.
                </p>

                <div className="mt-6 rounded-3xl border border-border bg-card/60 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Activity className="h-4 w-4 text-primary" />
                    Market pulse
                  </div>
                  {loading ? (
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <LoaderCircle className="h-4 w-4 animate-spin text-primary" />
                      Syncing live prices...
                    </div>
                  ) : error ? (
                    <p className="mt-4 text-sm text-muted-foreground">{error}</p>
                  ) : (
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {marketData.map((coin) => {
                        const isActive = coin.id === selectedAsset;
                        return (
                          <button
                            key={coin.id}
                            type="button"
                            onClick={() => setSelectedAsset(coin.id)}
                            className={`rounded-2xl border p-3 text-left transition-all ${isActive ? "border-primary/50 bg-primary/10 shadow-[0_0_25px_-10px_rgba(255,200,0,0.5)]" : "border-border bg-background/70 hover:border-primary/30"}`}
                          >
                            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                              <Coins className="h-4 w-4 text-primary" />
                              {coin.symbol.toUpperCase()}
                            </div>
                            <div className="mt-2 text-lg font-semibold text-foreground">{formatCurrency(coin.current_price)}</div>
                            <div className={`mt-1 text-xs ${coin.price_change_percentage_24h >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                              {coin.price_change_percentage_24h >= 0 ? "+" : ""}{coin.price_change_percentage_24h.toFixed(1)}%
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card/60 p-4 shadow-2xl">
                <div className="rounded-2xl border border-primary/20 bg-background/70 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Selected asset</div>
                      <div className="mt-1 font-display text-xl font-semibold text-foreground">
                        {selectedCoin ? selectedCoin.name : "Waiting for data"}
                      </div>
                    </div>
                    <div className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      Live
                    </div>
                  </div>

                  {selectedCoin ? (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-border bg-card/60 p-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                          <LineChart className="h-4 w-4 text-primary" />
                          Price
                        </div>
                        <p className="mt-2 text-lg font-semibold text-foreground">{formatCurrency(selectedCoin.current_price)}</p>
                        <p className={`mt-1 text-sm ${selectedCoin.price_change_percentage_24h >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                          {selectedCoin.price_change_percentage_24h >= 0 ? "+" : ""}{selectedCoin.price_change_percentage_24h.toFixed(1)}% in 24h
                        </p>
                      </div>
                      <div className="rounded-2xl border border-border bg-card/60 p-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                          <Zap className="h-4 w-4 text-primary" />
                          Volume
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground">{formatCurrency(selectedCoin.total_volume)}</p>
                        <p className="mt-1 text-sm text-muted-foreground">24h turnover</p>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-4 rounded-2xl border border-border bg-background/70 p-3">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Bot className="h-4 w-4 text-primary" />
                    Tino Agent chat
                  </div>

                  <div className="mb-4 overflow-hidden rounded-2xl border border-primary/20 bg-card/50 p-3">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Signal chart</div>
                        <div className="font-display text-lg font-semibold text-foreground">{selectedCoin ? selectedCoin.name : "Live market"}</div>
                      </div>
                      <div className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {selectedCoin ? formatCurrency(selectedCoin.current_price) : "--"}
                      </div>
                    </div>
                    <div className="h-40 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#FFD700" stopOpacity={0.45} />
                              <stop offset="100%" stopColor="#FFD700" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                          <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 11 }} />
                          <YAxis hide domain={["dataMin - 30", "dataMax + 30"]} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "rgba(17, 24, 39, 0.95)",
                              borderColor: "rgba(255, 215, 0, 0.4)",
                              borderRadius: 12,
                            }}
                            formatter={(value: number) => formatCurrency(value)}
                          />
                          <Area type="monotone" dataKey="price" stroke="#FFD700" strokeWidth={3} fill="url(#priceFill)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-2xl border border-border bg-card/50 p-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${message.role === "user" ? "bg-gradient-gold text-background" : "border border-border bg-background/70 text-foreground"}`}
                        >
                          {message.content}
                        </div>
                      </div>
                    ))}

                    {isReplying ? (
                      <div className="flex justify-start">
                        <div className="rounded-2xl border border-border bg-background/70 px-3 py-2 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-2">
                            <LoaderCircle className="h-4 w-4 animate-spin text-primary" />
                            Agent is synthesizing signals...
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {PROMPT_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => sendMessage(suggestion)}
                        className="rounded-full border border-border bg-background/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 rounded-2xl border border-border bg-background/70 p-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-primary" htmlFor="openai-key">
                      Gemini API key
                    </label>
                    <input
                      id="openai-key"
                      value={apiKeyInput}
                      onChange={(event) => setApiKeyInput(event.target.value)}
                      placeholder="Paste your Gemini API key here"
                      className="mt-2 w-full rounded-full border border-border bg-background/80 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                      If the file-based setup does not work, paste the Gemini key here and send a message again.
                    </p>
                  </div>

                  {backendError ? (
                    <div className="mt-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">
                      {backendError}
                    </div>
                  ) : null}

                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      sendMessage(draft);
                      setDraft("");
                    }}
                    className="mt-3 flex gap-2"
                  >
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder="Ask the agent anything..."
                      className="flex-1 rounded-full border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                    <button
                      type="submit"
                      className="grid h-11 w-11 place-items-center rounded-full bg-gradient-gold text-background transition-all hover:-translate-y-0.5"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="architecture" className="mt-16">
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-gradient-gold" />
              Architecture
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">
              A modular system designed for <span className="text-gradient-gold">specialized analysis</span>.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {ARCHITECTURE.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:border-primary/40">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-gold text-background">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 p-8 backdrop-blur">
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-gradient-gold" />
              Stack
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight">
              Recommended stack for an MVP and beyond.
            </h2>
            <div className="mt-6 space-y-4">
              {STACK.map((item) => (
                <div key={item.title} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Cpu className="h-4 w-4 text-primary" />
                    {item.title}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card/50 p-8 backdrop-blur">
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-gradient-gold" />
              MVP blueprint
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight">
              A simple first version focused on signal quality.
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <li className="flex gap-3"><Database className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Connect exchange APIs and fetch real-time price and volume data.</li>
              <li className="flex gap-3"><Layers3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Route requests through a central orchestrator that invokes all sub-agents.</li>
              <li className="flex gap-3"><Brain className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Summarize the outputs with an LLM that grounds its reasoning in live evidence.</li>
              <li className="flex gap-3"><TimerReset className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Add caching, retries, and a paper-trading mode before live execution.</li>
            </ul>
          </div>
        </section>

        <section id="roadmap" className="mt-16">
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-8 bg-gradient-gold" />
              Roadmap
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">
              Build it in phases without losing <span className="text-gradient-gold">execution discipline</span>.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ROADMAP.map((item) => (
              <div key={item.phase} className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                <div className="text-[10px] uppercase tracking-[0.3em] text-primary">{item.phase}</div>
                <h3 className="mt-3 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Tino Ha · Multi-Agent Crypto System
        </div>
      </footer>
    </div>
  );
}
