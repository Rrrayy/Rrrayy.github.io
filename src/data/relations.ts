import { articles, type Article } from "../lib/articles";

/**
 * 文章 → 项目的显式关联。
 *
 * 只写一张表，反向关联由这张表推导，保证两侧永远对称。
 * 手工指定而不是按标签自动匹配：13 篇文章、5 个带详情页的项目，
 * 人工判断更准，也不会出现「零拷贝硬蹭同标签文章」的假关联。
 * 没有真正对应项目的文章（文件系统、调度、编译链路）就留空。
 */
export type RelatedProject = {
	name: string;
	path: string;
	note: string;
};

export const articleProjects: Record<string, RelatedProject[]> = {
	"pydantic-agent-engineering": [
		{ name: "Agent Service Lab", path: "/projects/agent-service-lab/", note: "Pydantic 校验与结构化输出" },
		{ name: "EvidenceOps", path: "/projects/evidenceops/", note: "诊断结果的结构化契约" }
	],
	"python-async-fastapi-agent": [
		{ name: "Agent Service Lab", path: "/projects/agent-service-lab/", note: "asyncio 与 SSE 流式响应" },
		{ name: "EvidenceOps", path: "/projects/evidenceops/", note: "FastAPI 服务与事件流" }
	],
	"consistent-hashing": [
		{ name: "RPC Framework", path: "/projects/rpc/", note: "服务节点的哈希路由" },
		{ name: "Cache System", path: "/projects/cache-system/", note: "分片 LRU 的分布策略" }
	],
	"cpp-move-forward": [
		{ name: "RPC Framework", path: "/projects/rpc/", note: "异步回调里的对象所有权" }
	],
	"lambda-closure": [
		{ name: "RPC Framework", path: "/projects/rpc/", note: "请求回调与函数对象" }
	],
	"zero-copy": [
		{ name: "RPC Framework", path: "/projects/rpc/", note: "TCP 连接与缓冲区路径" }
	],
	"locks-and-condition-variables": [
		{ name: "Cache System", path: "/projects/cache-system/", note: "并发缓存的同步原语" },
		{ name: "RPC Framework", path: "/projects/rpc/", note: "Reactor 与工作线程同步" }
	],
	"cpp-threads": [
		{ name: "Cache System", path: "/projects/cache-system/", note: "多线程访问与压力测试" },
		{ name: "RPC Framework", path: "/projects/rpc/", note: "muduo 线程模型" }
	]
};

export function projectsForArticle(slug: string): RelatedProject[] {
	return articleProjects[slug] ?? [];
}

/** 从同一张表反推；articles.json 本身按时间倒序，取最近 3 篇。 */
export function articlesForProject(path: string): Article[] {
	const slugs = Object.entries(articleProjects)
		.filter(([, projects]) => projects.some((project) => project.path === path))
		.map(([slug]) => slug);
	return articles.filter((article) => slugs.includes(article.slug)).slice(0, 3);
}
