#!/usr/bin/env node
/**
 * 把「已经分析过的逐字稿」里的金句，回填到书斋卡片上。
 *
 * 背景：卡片上的金句只读 GUEST_QUOTES，而它以前只看 featured-library.json 里
 * 手填的 quote 字段（115 期全空）。可是 public/transcripts/*.json 里，
 * 不少期已经带 quotes / highlights 了（LLM 从逐字稿里挑的），
 * 详情页看得到、卡片上却看不到。
 *
 * 这里只搬运、不改写：挑完整的短句（12–70 字、以句号/感叹号收尾），
 * 生成 src/data/card-quotes.json，由 data.ts 合并进 GUEST_QUOTES。
 * 手填的 quote 仍然优先（见 data.ts 的合并顺序）。
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const DIR = join(process.cwd(), "public", "transcripts");
const OUT = join(process.cwd(), "src", "data", "card-quotes.json");
const MAX_QUOTES = 3;

/** 单独拎出来读不通的开头、以及广告口播 */
const BAD_HEAD = /^(的|了|着|过|状态|时候|话|事情|东西|问题|地方|部分|方面|所以|然后|但是|但|这个|那个|就是|因为|而且|不过|思|影|于|批)/;
/** 说明句子是从半截开始的：句尾停在虚词/半截动词上 */
const BAD_TAIL = /(改叫|叫做|就是|比如|例如|觉得|认为|变成|成为|包括|以及|还是|然后|所以|但是|而且|因为|如果|虽然|什么|怎么|时候|地方|东西|问题|部分|一样|这样|那样)$/;
const AD_READ = /(点赞|订阅|转发|打赏|广告|赞助|明镜|点点栏目|小贝壳|优惠码|下单)/;

function clean(s) {
  return String(s ?? "").replace(/\s+/g, "").trim();
}

function usable(s) {
  if (s.length < 12 || s.length > 60) return false;
  if (!/[。！!]$/.test(s)) return false;
  if (/[？?]$/.test(s)) return false;
  if (BAD_HEAD.test(s)) return false;
  if (AD_READ.test(s)) return false;
  if (BAD_TAIL.test(s.replace(/[。！!]$/, ""))) return false;
  if ((s.match(/[，,]/g) ?? []).length > 3) return false;
  return true;
}

const files = (await readdir(DIR)).filter((f) => f.endsWith(".json"));
const result = {};
let picked = 0;

for (const f of files) {
  const id = f.replace(/\.json$/, "");
  let t;
  try {
    t = JSON.parse(await readFile(join(DIR, f), "utf8"));
  } catch {
    continue;
  }

  const out = [];
  const push = (raw) => {
    const s = clean(typeof raw === "string" ? raw : raw?.text);
    if (!usable(s) || out.includes(s)) return;
    out.push(s);
  };

  // 1) 分析产出的 quotes（最像金句） 2) 同一次分析的 highlights
  for (const q of t.quotes ?? []) push(q);
  for (const h of t.highlights ?? []) if (out.length < MAX_QUOTES) push(h);

  if (out.length) {
    result[id] = out.slice(0, MAX_QUOTES);
    picked += 1;
  }
}

await writeFile(OUT, JSON.stringify(result, null, 1) + "\n", "utf8");
console.log(`扫到 ${files.length} 份稿，${picked} 期有可用金句 → ${OUT}`);
