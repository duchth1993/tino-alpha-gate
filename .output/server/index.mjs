globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-25T06:00:28.490Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/arrow-left-BE_M_rMX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-yVNMpVnrRIpD5yF+kuhXci9ZpXE\"",
		"mtime": "2026-07-26T08:44:59.894Z",
		"size": 154,
		"path": "../public/assets/arrow-left-BE_M_rMX.js"
	},
	"/assets/arrow-up-right-BUvAYbbg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9c-6T+4j8QC3SyNY4U/NXnra8Wfa7Q\"",
		"mtime": "2026-07-26T08:44:59.895Z",
		"size": 156,
		"path": "../public/assets/arrow-up-right-BUvAYbbg.js"
	},
	"/assets/crypto-agent-BlSB2_Si.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"377d-M7pcWBHqZbuWTmkd48fkK3rF5Cs\"",
		"mtime": "2026-07-26T08:44:59.895Z",
		"size": 14205,
		"path": "../public/assets/crypto-agent-BlSB2_Si.js"
	},
	"/assets/knowledge-base-i0-EsP5g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97-loBw8X8OMdLqpVDKrzZlmyyX0Xg\"",
		"mtime": "2026-07-26T08:44:59.896Z",
		"size": 151,
		"path": "../public/assets/knowledge-base-i0-EsP5g.js"
	},
	"/assets/knowledge-base.index-CTi7iNl5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12d2-iDNbg3zhDvKi5kwr7+wVG5IQ2AM\"",
		"mtime": "2026-07-26T08:44:59.896Z",
		"size": 4818,
		"path": "../public/assets/knowledge-base.index-CTi7iNl5.js"
	},
	"/assets/index-DLZ0Q-UH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5039f-MLsNhi5SZgDlKXeehdrDylmSrgs\"",
		"mtime": "2026-07-26T08:44:59.894Z",
		"size": 328607,
		"path": "../public/assets/index-DLZ0Q-UH.js"
	},
	"/assets/knowledge-base._slug-BEhV_Z79.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f59-lzBeWxvd5GwQFitW6r+Dbzqh7zk\"",
		"mtime": "2026-07-26T08:44:59.896Z",
		"size": 8025,
		"path": "../public/assets/knowledge-base._slug-BEhV_Z79.js"
	},
	"/assets/portfolio-a24RFooz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b87-p4H0BBT4QiZdj4msaFsZwKf6G4s\"",
		"mtime": "2026-07-26T08:44:59.897Z",
		"size": 7047,
		"path": "../public/assets/portfolio-a24RFooz.js"
	},
	"/assets/routes-C-t2Owh8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6518-PnZAvJlY/5p1v/F7PR/krlct0+g\"",
		"mtime": "2026-07-26T08:44:59.897Z",
		"size": 25880,
		"path": "../public/assets/routes-C-t2Owh8.js"
	},
	"/assets/styles-DAIykf2v.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"17235-PlK6yryy4NtVRue4PKXxRsh3gcE\"",
		"mtime": "2026-07-26T08:44:59.898Z",
		"size": 94773,
		"path": "../public/assets/styles-DAIykf2v.css"
	},
	"/assets/tino-hero-B7G-sKp3.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b700-NmKLl6W01L3o33zioPG8ULXrq4Y\"",
		"mtime": "2026-07-26T08:44:59.898Z",
		"size": 112384,
		"path": "../public/assets/tino-hero-B7G-sKp3.jpg"
	},
	"/assets/trending-up-wmN25yWg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"366-RS+2ya9T45EupfNS7yEwzbQ5d0w\"",
		"mtime": "2026-07-26T08:44:59.897Z",
		"size": 870,
		"path": "../public/assets/trending-up-wmN25yWg.js"
	},
	"/assets/useStore-BI3_Wmfo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b93-HMub9X0Xk4uow+36/yEAO0F56I4\"",
		"mtime": "2026-07-26T08:44:59.897Z",
		"size": 27539,
		"path": "../public/assets/useStore-BI3_Wmfo.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_1_rgFA = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_1_rgFA
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
