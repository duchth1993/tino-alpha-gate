import { A as notFound, f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as getCategoryBySlug } from "./knowledge-base-BxSVOFW_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/knowledge-base._slug-Cj7ACy7V.js
var $$splitComponentImporter = () => import("./knowledge-base._slug-DyOq3cno.mjs");
var Route = createFileRoute("/knowledge-base/$slug")({
	loader: ({ params }) => {
		const category = getCategoryBySlug(params.slug);
		if (!category) throw notFound();
		return { category };
	},
	head: ({ loaderData }) => {
		const category = loaderData?.category;
		const title = category ? `${category.title} · Knowledge Base · Tino Ha` : "Knowledge Base · Tino Ha";
		const description = category ? category.description : "Crypto trading knowledge hub by Tino Ha.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
