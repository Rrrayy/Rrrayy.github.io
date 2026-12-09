import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://rrrayy.github.io",
	output: "static",
	build: {
		format: "directory"
	},
	markdown: {
		// 文章正文自带「# 标题」，页面已经渲染了 h1，去掉重复的标题节点
		rehypePlugins: [
			() => (tree) => {
				const index = tree.children.findIndex((node) => node.type === "element" && node.tagName === "h1");
				if (index !== -1) tree.children.splice(index, 1);
			}
		],
		shikiConfig: {
			themes: {
				light: "github-light",
				dark: "vesper"
			},
			defaultColor: false,
			wrap: true,
			langs: ["bash", "c", "cpp", "json", "python", "sql", "text", "typescript", "yaml"]
		}
	}
});
