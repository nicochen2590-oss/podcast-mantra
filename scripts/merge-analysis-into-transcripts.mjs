#!/usr/bin/env node
/**
 * 把本机 data/analyze/<id>.json 里 result 的「精华」字段合并进
 * public/transcripts/<id>.json 静态文件，让线上访客也能看到
 * 核心观点 / 金句 / 概览 / 行动建议 / 案例 / 提问 / 关键词。
 *
 * 背景：export-public-data.mjs 只从 Supabase 的 transcripts 表导出有限字段，
 *       而精华（takeaways/quotes/overview/...）是本机 AI 分析后存在 data/analyze
 *       的结果，从未上云，所以静态站访客看不到精华。
 *
 * 只补「缺失」字段，不覆盖 Supabase 里已有的 segments/article/chapters/insights。
 * 用法：node scripts/merge-analysis-into-transcripts.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ANALYZE_DIR = "data/analyze";
const TRANS_DIR = "public/transcripts";

// 精华字段：analyze/<id>.json 的 result 里有，但 Supabase 导出没有的
const ESSENCE_FIELDS = [
  "overview",
  "takeaways",
  "quotes",
  "actions",
  "examples",
  "questions",
  "keywords",
  "highlights",
  "llm",
  "summary",
  "quality_note",
];

/** 判空：null / undefined / 空数组 / 空对象 / 空串都算空 */
function isEmpty(v) {
  if (v === null || v === undefined) return true;
  if (typeof v === "string") return v.trim() === "";
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") return Object.keys(v).length === 0;
  return false;
}

if (!fs.existsSync(ANALYZE_DIR) || !fs.existsSync(TRANS_DIR)) {
  console.error(`缺少目录：${ANALYZE_DIR} 或 ${TRANS_DIR}`);
  process.exit(1);
}

const analyzeFiles = fs.readdirSync(ANALYZE_DIR).filter((f) => f.endsWith(".json"));
let merged = 0;
let skipped = 0;

for (const file of analyzeFiles) {
  const id = file.slice(0, -5);
  const transPath = path.join(TRANS_DIR, `${id}.json`);
  if (!fs.existsSync(transPath)) continue; // 这份分析没有对应的公开逐字稿，跳过

  let result;
  try {
    const analyzed = JSON.parse(fs.readFileSync(path.join(ANALYZE_DIR, file), "utf8"));
    result = analyzed?.result;
  } catch {
    continue;
  }
  if (!result || typeof result !== "object") continue;

  const transcript = JSON.parse(fs.readFileSync(transPath, "utf8"));
  let changed = false;
  for (const key of ESSENCE_FIELDS) {
    if (isEmpty(transcript[key]) && !isEmpty(result[key])) {
      transcript[key] = result[key];
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(transPath, JSON.stringify(transcript));
    merged++;
  } else {
    skipped++;
  }
}

console.log(`已合并精华字段的逐字稿：${merged} 份（无需改动：${skipped} 份）`);

// 汇总校验
const all = fs.readdirSync(TRANS_DIR).filter((f) => f.endsWith(".json"));
const stat = { takeaways: 0, quotes: 0, overview: 0, highlights: 0 };
for (const f of all) {
  const d = JSON.parse(fs.readFileSync(path.join(TRANS_DIR, f), "utf8"));
  for (const k of Object.keys(stat)) if (!isEmpty(d[k])) stat[k]++;
}
console.log(`静态逐字稿共 ${all.length} 份，其中：`);
for (const [k, v] of Object.entries(stat)) console.log(`  ${k}: ${v}/${all.length}`);
