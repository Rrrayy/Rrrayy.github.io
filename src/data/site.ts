export const profile = {
	name: "Rray",
	handle: "Rrrayy",
	university: "南京邮电大学 · 计算机科学与技术",
	universityEn: "Nanjing University of Posts and Telecommunications",
	location: "南京，中国",
	positioning: "Measure. Explain. Improve.",
	intro:
		"南京邮电大学计算机科学与技术专业在读。C++ 服务端开发与 Agent 工作流：网络与并发、分布式基础设施，以及工具边界与运行证据。",
	shortBio: "CS student exploring C++ server-side systems and reliable AI agents.",
	email: "3111937934@qq.com",
	github: "https://github.com/Rrrayy",
	csdn: "https://blog.csdn.net/rr666888?type=blog",
	site: "https://rrrayy.github.io"
};

export const openSource = {
	repo: "apache/trafficserver",
	org: "Apache Traffic Server",
	namespace: "apache",
	name: "trafficserver",
	title: "两个事件系统修复合并进 v11.0.0",
	detail: "Apache 顶级项目，C++ 缓存代理服务器。修复涉及事件系统调度路径，已随 v11.0.0 发布。",
	label: "Apache 顶级项目",
	version: "merged · v11.0.0",
	pulls: [
		{ id: "#14230", url: "https://github.com/apache/trafficserver/pull/14230" },
		{ id: "#14232", url: "https://github.com/apache/trafficserver/pull/14232" }
	]
};

export const additionalContributions = [
	{
		repo: "nlohmann/json",
		namespace: "nlohmann",
		name: "json",
		title: "JSON Patch 长键查找性能优化",
		detail: "单操作 JSON Patch 对长键采用透明 string_view 查找，避免创建临时字符串。33 字符键场景下，CI 基准显示 GCC 与 Clang 快 22.8%，MSVC 快 19.2%。",
		label: "C++ JSON library",
		version: "merged · 2026-12-19",
		pulls: [{ id: "#6256", url: "https://github.com/nlohmann/json/pull/6256" }]
	}
];

/**
 * 首页项目列表：顺序 = 重要程度。
 * status: building | shipped | archived
 */
export const featuredWork = [
	{
		name: "EvidenceOps",
		status: "building" as const,
		statusLabel: "构建中",
		period: "2026",
		summary:
			"证据驱动的故障诊断 Agent。每次 Run 把模型调用、受限只读工具、运行证据与诊断报告绑在一起，支持历史回查、事件重放与离线评测。",
		technologies: ["Python", "FastAPI", "C++20", "Next.js", "BM25 / RRF"],
		path: "/projects/evidenceops/",
		repo: "https://github.com/Rrrayy/EvidenceOps"
	},
	{
		name: "job-desk",
		status: "shipped" as const,
		statusLabel: "已发布 · v3.4.2",
		period: "2026",
		summary:
			"把求职当事件流管的本地台账：11 个招聘源自动汇总岗位池，投递看板、日历与日报，AI 打分与 JD 匹配。零账号、零后端，数据只在本机。",
		technologies: ["React", "TypeScript", "Local-first"],
		path: "/applications/job-desk/",
		repo: "https://github.com/Rrrayy/job-desk"
	},
	{
		name: "RPC Framework",
		status: "shipped" as const,
		statusLabel: "C++17 实现",
		period: "2026",
		summary:
			"从远程调用链路拆解协议、网络、服务发现与连接复用：Protobuf 编解码、muduo Reactor、ZooKeeper 注册发现与请求 ID 异步回调。",
		technologies: ["C++17", "Protobuf", "muduo", "ZooKeeper"],
		path: "/projects/rpc/",
		repo: "https://github.com/Rrrayy/RPC"
	}
];

export const stack = [
	{
		group: "C++ 与系统",
		items: "C++17 / C++20 · Linux · TCP/IP · epoll · 多线程 · 内存管理"
	},
	{
		group: "分布式与数据",
		items: "RPC · Protobuf · muduo · ZooKeeper · Redis · MySQL · PostgreSQL · SQLite"
	},
	{
		group: "Agent 与后端",
		items: "Python · FastAPI · asyncio · Pydantic · SSE · BM25 · RRF"
	},
	{
		group: "构建与验证",
		items: "CMake · GDB · Docker · pytest · Git · GitHub Actions"
	}
];

export const now = {
	label: "现在",
	items: [
		{ k: "开发", v: "基于 AI 算法的 2048 小游戏" },
		{ k: "学习", v: "LangGraph 控制流 · LangSmith 追踪评测" },
		{ k: "维护", v: "job-desk · 招聘源采集与桌面版" }
	],
	note: "LangGraph 与 LangSmith 仍在验证阶段，尚未作为集成能力写入 EvidenceOps。"
};

export const learningFocus = ["Harness 架构", "LangChain 1.2", "LangGraph", "LangSmith"];

export const jobDesk = {
	name: "Job Desk",
	category: "本地求职工作台",
	description:
		"本地优先的求职台账：11 个招聘源汇总岗位池，简历工作台、投递看板、日历与今天页。无需注册、数据只在本机，可打包成便携版双击即用。",
	technologies: ["React", "TypeScript", "Node.js", "本地优先"],
	repository: "https://github.com/Rrrayy/job-desk",
	release: "https://github.com/Rrrayy/job-desk/releases/latest",
	releaseVersion: "v3.4.2"
};

export const evidenceOps = {
	name: "EvidenceOps",
	status: "开发中",
	category: "本机软件故障诊断",
	description:
		"围绕 Harness 架构持续演进的本机诊断工作台，把受控工具、Run 生命周期、上下文治理与证据归档组织成可追踪、可回放的 Agent 流程。",
	capabilities: [
		"Run 生命周期、上下文预算与 Token Ledger",
		"白名单工具、证据引用与历史事件回放",
		"20 案例诊断评测与 BM25 / RRF 检索对照",
		"C++20 日志解析器与 Python Adapter"
	],
	technologies: ["Python", "FastAPI", "Next.js", "React", "C++20", "SQLAlchemy", "SQLite", "PostgreSQL", "SSE"],
	publicRepository: true,
	repository: "https://github.com/Rrrayy/EvidenceOps"
};

export const rpcProject = {
	name: "RPC Framework",
	category: "C++ · 分布式通信",
	description: "从远程调用链路拆解协议、网络、服务发现与连接复用，保留可运行实现和压测边界。",
	technologies: ["C++", "Protobuf", "muduo", "ZooKeeper", "TCP"],
	repository: "https://github.com/Rrrayy/RPC",
	path: "/projects/rpc/"
};

export const cacheProject = {
	name: "Cache System",
	category: "C++ · 缓存策略",
	description:
		"C++17 模板缓存库，覆盖 FIFO、LRU、LFU、LRU-K、分片 LRU 与 ARC 等策略，并用固定访问序列比较命中表现。",
	technologies: ["C++17", "LRU / LFU / ARC", "模板", "CMake"],
	repository: "https://github.com/Rrrayy/Cache-System",
	path: "/projects/cache-system/"
};

export const agentServiceProject = {
	name: "Agent Service Lab",
	category: "Python · LLM Agent 后端",
	description:
		"可测试的 Agent 服务实验：连接模型 Provider、受限工具运行时和结构化诊断结果，支持 JSON 与 SSE 响应。",
	technologies: ["Python", "FastAPI", "asyncio", "Tool Runtime", "SSE"],
	repository: "https://github.com/Rrrayy/ai-python-service-lab",
	readme: "https://github.com/Rrrayy/ai-python-service-lab/blob/master/README.md",
	path: "/projects/agent-service-lab/"
};

export const priorityProjects = [rpcProject, cacheProject, agentServiceProject];

export const allProjects = [
	{
		name: "EvidenceOps",
		period: "2026",
		state: "构建中",
		building: true,
		summary:
			"证据驱动的故障诊断 Agent：受控只读工具、Run 生命周期、上下文预算与证据归档，附 20 案例离线评测。",
		technologies: ["Python", "FastAPI", "C++20", "Next.js", "BM25 / RRF"],
		path: "/projects/evidenceops/",
		repo: "https://github.com/Rrrayy/EvidenceOps"
	},
	{
		name: "job-desk",
		period: "2026",
		state: "已发布 · v3.4.2",
		building: false,
		summary:
			"本地优先的求职台账：11 个招聘源汇总岗位池，投递看板、日历与日报，AI 打分与 JD 匹配，零账号零后端。",
		technologies: ["React", "TypeScript", "Local-first"],
		path: "/applications/job-desk/",
		repo: "https://github.com/Rrrayy/job-desk"
	},
	...priorityProjects.map((project) => ({
		name: project.name,
		period: project.name === "Agent Service Lab" ? "2026" : "2025",
		state: project.name === "Agent Service Lab" ? "Python" : "C++17",
		building: false,
		summary: project.description,
		technologies: project.technologies,
		path: project.path,
		repo: project.repository
	}))
];

export const updateLog = {
	date: "2026-12-09",
	title: "重写站点视觉与信息结构",
	description: "按 GitHub 主页对齐身份、项目与开源贡献，改为克制的暗色排版系统。"
};
