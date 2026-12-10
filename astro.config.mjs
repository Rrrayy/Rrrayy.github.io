import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://rrrayy.github.io",
	output: "static",
	build: {
		format: "directory"
	},
	markdown: {
		// 正文自带「# 标题」和手写「目录」，页面已渲染这两者，构建时去掉重复节点
		rehypePlugins: [
			() => (tree) => {
				const textOf = (node) => {
					if (node.type === "text") return node.value;
					if (!node.children) return "";
					return node.children.map(textOf).join("");
				};
				const isHeading = (node, tags) => node.type === "element" && tags.includes(node.tagName);

				const h1 = tree.children.findIndex((node) => isHeading(node, ["h1"]));
				if (h1 !== -1) tree.children.splice(h1, 1);

				const dropToc = (parent) => {
					if (!parent.children) return;
					for (let i = 0; i < parent.children.length; i += 1) {
						const child = parent.children[i];
						if (isHeading(child, ["h2", "h3"]) && textOf(child).trim().startsWith("目录")) {
							let end = i + 1;
							while (end < parent.children.length && !isHeading(parent.children[end], ["h1", "h2"])) end += 1;
							parent.children.splice(i, end - i);
							i -= 1;
							continue;
						}
						dropToc(child);
					}
				};
				dropToc(tree);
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
