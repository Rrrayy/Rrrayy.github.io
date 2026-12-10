/**
 * 抓取 GitHub 公开数据，生成 /timeline 页面使用的静态时间线数据。
 *
 * 数据来源全部是 GitHub REST API 的真实时间戳：
 *   - 仓库 created_at / pushed_at
 *   - Release published_at
 *   - 指定 PR 的 merged_at
 *   - 本站仓库的关键提交
 *
 * 用法：npm run fetch:timeline
 * 输出：src/data/github-timeline.json
 *
 * 注意：这是维护脚本，不参与站点构建。生成的 JSON 会提交进仓库，
 * 因此线上构建不依赖网络，也不会被 API 限流影响。
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { platform } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const USER = "Rrrayy";
const API = "https://api.github.com";
const SITE_REPO = "Rrrayy.github.io";
const RELEASE_REPOS = ["Rrrayy/job-desk"];
const TRACKED_PULLS = [
	{ owner: "apache", repo: "trafficserver", number: 14230 },
	{ owner: "apache", repo: "trafficserver", number: 14232 }
];

const curlArgs = [
	"-sS",
	"-m",
	"30",
	"-H",
	"Accept: application/vnd.github+json",
	"-H",
	"User-Agent: rrrayy-site-timeline"
];
// Windows 的 schannel 默认会检查证书吊销列表，CI/本机都拿不到 CRL 时会失败；
// 只跳过吊销检查，证书链本身仍然验证。
if (platform() === "win32") curlArgs.push("--ssl-no-revoke");

function get(path) {
	const raw = execFileSync("curl", [...curlArgs, `${API}${path}`], {
		encoding: "utf8",
		maxBuffer: 40 * 1024 * 1024
	});
	const data = JSON.parse(raw);
	if (data && typeof data === "object" && !Array.isArray(data) && data.message) {
		throw new Error(`GitHub API ${path}: ${data.message}`);
	}
	return data;
}

const clip = (text, max = 140) => {
	const clean = String(text ?? "")
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/^\s*#{1,6}\s+/gm, "")
		.replace(/^\s*[-*+]\s+/gm, "")
		.replace(/^\s*[-:|\s]+$/gm, "")
		.replace(/\*\*([^*]+)\*\*/g, "$1")
		.replace(/\*([^*]+)\*/g, "$1")
		.replace(/`([^`]+)`/g, "$1")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/[|>]/g, " ")
		.replace(/\s+/g, " ")
		.trim();
	return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
};

const items = [];

// 1. 仓库创建：每个仓库的起点，时间来自 GitHub 而非手写年份
const repos = get(`/users/${USER}/repos?per_page=100&sort=created&direction=desc`);
for (const repo of repos) {
	items.push({
		date: repo.created_at.slice(0, 10),
		kind: "repo",
		title: `创建仓库 ${repo.name}`,
		detail: clip(repo.description) || "公开仓库",
		url: repo.html_url,
		repo: repo.name
	});
}

// 2. Release：版本迭代的真实发布节点
for (const fullName of RELEASE_REPOS) {
	const releases = get(`/repos/${fullName}/releases?per_page=100`);
	for (const release of releases) {
		items.push({
			date: (release.published_at ?? release.created_at).slice(0, 10),
			kind: "release",
			title: `${String(release.name || release.tag_name).replace(/^Job Desk\s*/i, "")} 发布`,
			detail: clip(release.body) || `${fullName.split("/")[1]} 版本更新`,
			url: release.html_url,
			repo: fullName.split("/")[1]
		});
	}
}

// 3. PR：只收录明确 merged 的，opened 不算贡献
for (const pull of TRACKED_PULLS) {
	const data = get(`/repos/${pull.owner}/${pull.repo}/pulls/${pull.number}`);
	if (!data.merged || !data.merged_at) continue;
	items.push({
		date: data.merged_at.slice(0, 10),
		kind: "pr",
		title: `${pull.owner}/${pull.repo} PR #${pull.number} 合入`,
		detail: clip(data.title),
		url: data.html_url,
		repo: `${pull.owner}/${pull.repo}`
	});
}

// 4. 本站关键提交：每月最多 3 条 feat/fix/perf/ci，避免时间线被提交刷屏
const commits = get(`/repos/${USER}/${SITE_REPO}/commits?per_page=100`);
const perMonth = new Map();
for (const commit of commits) {
	const date = commit.commit.author.date.slice(0, 10);
	const month = date.slice(0, 7);
	const message = commit.commit.message.split("\n")[0].trim();
	if (!/^(feat|fix|perf|ci|refactor):/.test(message)) continue;
	const used = perMonth.get(month) ?? 0;
	if (used >= 3) continue;
	perMonth.set(month, used + 1);
	items.push({
		date,
		kind: "commit",
		title: `站点：${message}`,
		detail: "个人网站 github.io 仓库提交",
		url: commit.html_url,
		repo: SITE_REPO
	});
}

items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

const output = {
	fetchedAt: new Date().toISOString(),
	source: `https://api.github.com/users/${USER}`,
	user: USER,
	items
};

const outPath = resolve(dirname(fileURLToPath(import.meta.url)), "../src/data/github-timeline.json");
writeFileSync(outPath, `${JSON.stringify(output, null, "\t")}\n`, "utf8");
console.log(`Wrote ${items.length} items to ${outPath}`);
for (const kind of ["repo", "release", "pr", "commit"]) {
	console.log(`  ${kind}: ${items.filter((item) => item.kind === kind).length}`);
}
