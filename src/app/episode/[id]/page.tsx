import { notFound } from "next/navigation";
import { GuestEpisodeView } from "./guest-episode";
import { findGuestEpisode, findPublicEpisode, PUBLIC_EPISODES } from "@/lib/guest/data";

/**
 * 详情页不再区分登录 / 未登录，只有一种：本机书斋里的一期。
 *
 * 公开索引与云端公开库（470 期）都在构建期读得到，作为初始值传下去；
 * 自己粘进来的那一期只存在浏览器里，服务端查不到，交给客户端读回来。
 */
/** 静态导出时要把所有期的页面预先生成出来（id 来自本地数据文件，构建期不需要联网） */
export function generateStaticParams() {
  const ids = new Set<string>();
  try {
    const lib = require("@/data/featured-library.json") as { episodes: { url?: string }[] };
    (lib.episodes ?? []).forEach((e, i) => ids.add(`guest-e-${String(i + 1).padStart(3, "0")}`));
  } catch { /* 忽略 */ }
  PUBLIC_EPISODES.forEach((e) => ids.add(e.id));
  ids.add("guest-e-006");
  return [...ids].map((id) => ({ id }));
}

export default async function EpisodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const seed = findGuestEpisode(id) ?? findPublicEpisode(id);
  if (!seed) notFound();
  return <GuestEpisodeView id={id} seed={seed} />;
}
