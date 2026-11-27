#!/usr/bin/env node
/**
 * 把「公开可读」的内容导出成静态文件，让部署后的站点不依赖 Supabase：
 *
 *   src/data/public-library.json        470 期元数据 + 节目简介
 *   src/data/bundled-transcript-ids.json 34 份逐字稿的 id（只给列表打「全文」标）
 *   public/transcripts/<id>.json        34 份逐字稿正文（按需加载，不再塞进 JS 包）
 *
 * 只读 Supabase 的公开表（episodes / transcripts），不需要 service key。
 * 用法：node scripts/export-public-data.mjs
 */
import fs from "node:fs";
import path from "node:path";

const env = Object.fromEntries(
  fs.readFileSync(".env.local", "utf8").split("\n")
    .map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].trim()])
);

const URL = env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = env.NEXT_PUBLIC_SUPABASE_KEY;
if (!URL || !KEY) {
  console.error("缺少 NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_KEY");
  process.exit(1);
}

async function get(table, select) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const res = await fetch(`${URL}/rest/v1/${table}?select=${select}&limit=1000&offset=${from}`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
    });
    if (!res.ok) throw new Error(`${table}: ${res.status} ${await res.text()}`);
    const rows = await res.json();
    out.push(...rows);
    if (rows.length < 1000) break;
  }
  return out;
}

const episodes = await get(
  "episodes",
  "id,title,show,author,cover_url,audio_url,duration_sec,published_at,source_url,platform,theme,subtopic,content_type,audience,summary,created_at"
);
const transcripts = await get("transcripts", "episode_id,segments,edited,article,chapters,insights,mindmap,llm,quality_note");

const slim = episodes.map((e) => ({
  id: e.id,
  title: e.title,
  show: e.show ?? e.author ?? "",
  author: e.author ?? e.show ?? "",
  cover_url: e.cover_url ?? null,
  audio_url: e.audio_url ?? null,
  duration_sec: e.duration_sec ?? null,
  published_at: e.published_at ?? null,
  source_url: e.source_url ?? null,
  platform: e.platform ?? "xiaoyuzhou",
  theme: e.theme ?? null,
  subtopic: e.subtopic ?? null,
  content_type: e.content_type ?? null,
  audience: e.audience ?? null,
  summary: e.summary ?? null,
  created_at: e.created_at ?? null,
}));

fs.writeFileSync("src/data/public-library.json", JSON.stringify(slim));

const ids = [...new Set(transcripts.map((t) => t.episode_id))].sort();
fs.writeFileSync("src/data/bundled-transcript-ids.json", JSON.stringify(ids, null, 2));

fs.rmSync("public/transcripts", { recursive: true, force: true });
fs.mkdirSync("public/transcripts", { recursive: true });
for (const t of transcripts) {
  const { episode_id, ...body } = t;
  fs.writeFileSync(
    path.join("public/transcripts", `${episode_id}.json`),
    JSON.stringify(body)
  );
}

// 合并本机 AI 分析精华（takeaways/quotes/overview/...）到静态逐字稿，
// 否则线上访客只能看到正文、看不到「精华」标签页的内容。
await import("./merge-analysis-into-transcripts.mjs");

console.log(`episodes ${slim.length} · transcripts ${transcripts.length}`);
console.log(`public-library.json ${(fs.statSync("src/data/public-library.json").size / 1024).toFixed(0)} KB`);
