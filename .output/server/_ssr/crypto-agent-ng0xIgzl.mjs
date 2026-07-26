import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Bot, N as ArrowRight, P as ArrowLeft, T as Cpu, a as TimerReset, f as SearchCheck, i as TrendingUp, k as Brain, l as ShieldCheck, n as Workflow, p as Radar, s as Sparkles, v as Layers, w as Database } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/crypto-agent-ng0xIgzl.js
var import_jsx_runtime = require_jsx_runtime();
var ARCHITECTURE = [
	{
		title: "Orchestrator",
		description: "Routes each request to the best specialist agent and coordinates the workflow.",
		icon: Workflow
	},
	{
		title: "Market Data Agent",
		description: "Collects price feeds, volume, indicators, and trend context from exchange APIs.",
		icon: TrendingUp
	},
	{
		title: "Sentiment Agent",
		description: "Monitors news, socials, and market mood to add context beyond the charts.",
		icon: Radar
	},
	{
		title: "On-Chain Agent",
		description: "Tracks whale movements, flows, and wallet activity for early signal detection.",
		icon: SearchCheck
	},
	{
		title: "Decision Engine",
		description: "Combines evidence from each agent into a structured analysis and recommendation.",
		icon: Brain
	},
	{
		title: "Risk Guard",
		description: "Applies risk scoring, disclaimers, limits, and guardrails before any signal is surfaced.",
		icon: ShieldCheck
	}
];
var STACK = [
	{
		title: "Runtime",
		body: "Python 3.11+ with LangGraph and LangChain for agent orchestration."
	},
	{
		title: "LLM",
		body: "OpenAI GPT-4o, Claude, or local Ollama for privacy-first experiments."
	},
	{
		title: "Data",
		body: "CCXT, Binance, CoinGecko, Etherscan, and Dune for market and on-chain context."
	},
	{
		title: "Infrastructure",
		body: "PostgreSQL, Redis, Docker, and Celery for caching, queues, and deployment."
	}
];
var ROADMAP = [
	{
		phase: "Phase 1",
		title: "Foundation",
		body: "Set up the project, connect exchange APIs, and deliver a working crypto Q&A experience."
	},
	{
		phase: "Phase 2",
		title: "Data Agents",
		body: "Add technical signals, sentiment analysis, and on-chain monitoring to create richer context."
	},
	{
		phase: "Phase 3",
		title: "Decision Layer",
		body: "Introduce orchestration, prompt design, RAG memory, and risk scoring for more grounded outputs."
	},
	{
		phase: "Phase 4",
		title: "Production",
		body: "Ship chat interfaces, alerts, logging, paper trading, and monitoring for real-world use."
	}
];
function CryptoAgentPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-background text-foreground overflow-x-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"aria-hidden": true,
				className: "pointer-events-none fixed inset-0 -z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 grid-bg opacity-60" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#FFAA00]/10 blur-[140px]" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "group flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-8 w-8 place-items-center rounded-md bg-gradient-gold text-background font-bold shadow-[0_0_20px_-4px_rgba(255,200,0,0.6)]",
							children: "T"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-sm font-semibold tracking-wide",
							children: ["TINO", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-gold",
								children: ".HA"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5 text-primary" }), "Back Home"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-6 py-16 md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative overflow-hidden rounded-[2rem] border border-primary/30 bg-card/60 p-8 backdrop-blur md:p-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/15 blur-3xl" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FFAA00]/10 blur-3xl" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gradient-gold" }), "Multi-Agent Crypto System"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl",
										children: [
											"An AI agent layer for ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-gradient-gold",
												children: "market analysis"
											}),
											", ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-gradient-gold",
												children: "research"
											}),
											", and ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-gradient-gold",
												children: "risk review"
											}),
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground",
										children: "The concept is a collaborative system where specialist agents work together to analyze prices, sentiment, on-chain activity, and risk before producing a grounded answer."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 flex flex-wrap gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#architecture",
											className: "group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-sm font-semibold text-background shadow-[0_0_30px_-6px_rgba(255,200,0,0.7)] transition-all hover:-translate-y-0.5",
											children: ["Explore architecture", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#roadmap",
											className: "inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/50",
											children: "View roadmap"
										})]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl border border-primary/30 bg-background/80 p-6 shadow-2xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-11 w-11 place-items-center rounded-full bg-gradient-gold text-background",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-[0.3em] text-primary",
											children: "Live workflow"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-lg font-semibold text-foreground",
											children: "Tino Agent OS"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-border bg-card/60 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-sm font-semibold text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }), "Query: “Should I enter ETH now?”"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted-foreground",
												children: "Market, sentiment, and on-chain signals are gathered in parallel before synthesis."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-border bg-card/60 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-sm font-semibold text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary" }), "Guardrails: risk review enabled"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted-foreground",
												children: "The system adds disclaimers, position sizing context, and evidence-based framing."
											})]
										})]
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "architecture",
						className: "mt-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gradient-gold" }), "Architecture"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-3xl font-bold leading-tight md:text-4xl",
								children: [
									"A modular system designed for ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient-gold",
										children: "specialized analysis"
									}),
									"."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-6 md:grid-cols-2 xl:grid-cols-3",
							children: ARCHITECTURE.map((item) => {
								const Icon = item.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:border-primary/40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-10 w-10 place-items-center rounded-lg bg-gradient-gold text-background",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 font-display text-xl font-semibold text-foreground",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-muted-foreground",
											children: item.description
										})
									]
								}, item.title);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 p-8 backdrop-blur",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gradient-gold" }), "Stack"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl font-bold leading-tight",
									children: "Recommended stack for an MVP and beyond."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6 space-y-4",
									children: STACK.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-border/60 bg-background/70 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-sm font-semibold text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-4 w-4 text-primary" }), item.title]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted-foreground",
											children: item.body
										})]
									}, item.title))
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border bg-card/50 p-8 backdrop-blur",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gradient-gold" }), "MVP blueprint"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl font-bold leading-tight",
									children: "A simple first version focused on signal quality."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), " Connect exchange APIs and fetch real-time price and volume data."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), " Route requests through a central orchestrator that invokes all sub-agents."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), " Summarize the outputs with an LLM that grounds its reasoning in live evidence."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimerReset, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), " Add caching, retries, and a paper-trading mode before live execution."]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "roadmap",
						className: "mt-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gradient-gold" }), "Roadmap"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-3xl font-bold leading-tight md:text-4xl",
								children: [
									"Build it in phases without losing ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient-gold",
										children: "execution discipline"
									}),
									"."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-6 md:grid-cols-2",
							children: ROADMAP.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-border bg-card/50 p-6 backdrop-blur",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase tracking-[0.3em] text-primary",
										children: item.phase
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-3 font-display text-xl font-semibold text-foreground",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm leading-relaxed text-muted-foreground",
										children: item.body
									})
								]
							}, item.phase))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border/60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Tino Ha · Multi-Agent Crypto System"
					]
				})
			})
		]
	});
}
//#endregion
export { CryptoAgentPage as component };
