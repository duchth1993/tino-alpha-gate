import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useRouter, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$6 } from "./knowledge-base._slug-Cj7ACy7V.mjs";
import { t as canton_network_png_asset_default } from "./canton-network.png.asset-DgOkP5yt.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Blao_L68.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DAIykf2v.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$5 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Tino Ha — Crypto Trader & Content Creator" },
			{
				name: "description",
				content: "From Saigon streets to the global chain. Honest alpha, trading insights, and airdrop hunting from Tino Ha."
			},
			{
				name: "author",
				content: "Tino Ha"
			},
			{
				property: "og:title",
				content: "Tino Ha — Crypto Trader & Content Creator"
			},
			{
				property: "og:description",
				content: "From Saigon streets to the global chain. Honest alpha, trading insights, and airdrop hunting from Tino Ha."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "Tino Ha — Crypto Trader & Content Creator"
			},
			{
				name: "twitter:description",
				content: "From Saigon streets to the global chain. Honest alpha, trading insights, and airdrop hunting from Tino Ha."
			},
			{
				property: "og:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/oJU2D38m0gNkE6o8RJBwZxwk2ph1/social-images/social-1784715387850-logo-blue.webp"
			},
			{
				name: "twitter:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/oJU2D38m0gNkE6o8RJBwZxwk2ph1/social-images/social-1784715387850-logo-blue.webp"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$5.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$4 = () => import("./routes-AlsH9ZHH.mjs");
var Route$4 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./crypto-agent-ng0xIgzl.mjs");
var Route$3 = createFileRoute("/crypto-agent")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./knowledge-base-p42Ot-zF.mjs");
var Route$2 = createFileRoute("/knowledge-base")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./portfolio-_R6nKyYp.mjs");
var Route$1 = createFileRoute("/portfolio")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({ meta: [
		{ title: "Creator Portfolio · Tino Ha" },
		{
			name: "description",
			content: "Visual work by Tino Ha — crypto content, on-chain explainers, and short-form video from Saigon."
		},
		{
			property: "og:title",
			content: "Creator Portfolio · Tino Ha"
		},
		{
			property: "og:description",
			content: "Visual work by Tino Ha — crypto content, on-chain explainers, and short-form video from Saigon."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			property: "og:image",
			content: canton_network_png_asset_default.url
		},
		{
			name: "twitter:image",
			content: canton_network_png_asset_default.url
		}
	] })
});
var $$splitComponentImporter = () => import("./knowledge-base.index-BqozfSPt.mjs");
var Route = createFileRoute("/knowledge-base/")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({ meta: [
		{ title: "Knowledge Base · Tino Ha" },
		{
			name: "description",
			content: "Crypto trading knowledge hub by Tino Ha — from basic trading to alpha hunting, risk management, and airdrop guides."
		},
		{
			property: "og:title",
			content: "Knowledge Base · Tino Ha"
		},
		{
			property: "og:description",
			content: "Crypto trading knowledge hub by Tino Ha — from basic trading to alpha hunting, risk management, and airdrop guides."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] })
});
var IndexRoute = Route$4.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$5
});
var CryptoAgentRoute = Route$3.update({
	id: "/crypto-agent",
	path: "/crypto-agent",
	getParentRoute: () => Route$5
});
var KnowledgeBaseRoute = Route$2.update({
	id: "/knowledge-base",
	path: "/knowledge-base",
	getParentRoute: () => Route$5
});
var PortfolioRoute = Route$1.update({
	id: "/portfolio",
	path: "/portfolio",
	getParentRoute: () => Route$5
});
var KnowledgeBaseIndexRoute = Route.update({
	id: "/",
	path: "/",
	getParentRoute: () => KnowledgeBaseRoute
});
var KnowledgeBaseRouteChildren = {
	KnowledgeBaseSlugRoute: Route$6.update({
		id: "/$slug",
		path: "/$slug",
		getParentRoute: () => KnowledgeBaseRoute
	}),
	KnowledgeBaseIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	CryptoAgentRoute,
	KnowledgeBaseRoute: KnowledgeBaseRoute._addFileChildren(KnowledgeBaseRouteChildren),
	PortfolioRoute
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
