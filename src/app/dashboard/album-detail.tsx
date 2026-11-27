"use client";

/**
 * 一个专辑的内部页：收藏内容 + 关联专辑。
 */
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Disc3, ArrowLeft, Trash2, Headphones, Network, Library,
} from "lucide-react";
import type { Episode, Topic } from "./types";
import { displayCover } from "@/lib/guest/data";
import { loadTranscriptMap } from "@/lib/guest/store";

type Props = {
  topic: Topic;
  topics: Topic[];
  episodes: Episode[];
  onBack: () => void;
  onOpenTopic: (id: string) => void;
  onOpenEpisode: (id: string) => void;
  onDelete: (t: Topic) => void;
};

function fmtDur(sec: number | null) {
  if (!sec) return "";
  const m = Math.floor(sec / 60), h = Math.floor(m / 60);
  return h > 0 ? `${h}小时${m % 60}分` : `${m}分钟`;
}

export function AlbumDetail({
  topic, topics, episodes, onBack, onOpenTopic, onOpenEpisode, onDelete,
}: Props) {
  const [tab, setTab] = useState<"items" | "related">("items");

  const eps = useMemo(() => episodes.filter((e) => e.topic_id === topic.id), [episodes, topic.id]);
  const transcripts = useMemo(() => loadTranscriptMap(), []);

  const relatedTopics = useMemo(() => {
    const mine = new Set<string>();
    for (const e of eps) for (const k of transcripts[e.id]?.keywords ?? []) mine.add(k.term);
    return topics
      .filter((t) => t.id !== topic.id)
      .map((t) => {
        const their = new Set<string>();
        episodes.filter((e) => e.topic_id === t.id).forEach((e) => {
          for (const k of transcripts[e.id]?.keywords ?? []) their.add(k.term);
        });
        const overlap = [...mine].filter((k) => their.has(k));
        return { topic: t, overlap };
      })
      .sort((a, b) => b.overlap.length - a.overlap.length)
      .slice(0, 4);
  }, [eps, episodes, topics, topic.id, transcripts]);

  return (
    <div className="album-detail">
      <button className="album-back" onClick={onBack}><ArrowLeft size={15} /> 回专辑墙</button>

      <header className="album-detail-head">
        <span className="album-detail-glyph" style={{ background: topic.color || "#9a8bc4" }}><Disc3 size={22} /></span>
        <div>
          <h1 className="brush-title">{topic.name}</h1>
          <p>{eps.length} 期 · 收进这一间屋子的声音</p>
        </div>
        <div className="album-detail-actions">
          <button className="danger" onClick={() => onDelete(topic)}><Trash2 size={14} /> 删专辑</button>
        </div>
      </header>

      <nav className="album-tabs">
        {([["items", "收藏内容", Library], ["related", "关联专辑", Network]] as const).map(([k, label, Icon]) => (
          <button key={k} className={tab === k ? "active" : ""} onClick={() => setTab(k)}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </nav>

      {tab === "items" && (
        eps.length ? (
          <div className="album-items">
            {eps.map((e) => (
              <Link key={e.id} href={`/episode/${e.id}`} className="album-item">
                {displayCover(e) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={displayCover(e) as string} alt="" />
                ) : <div className="album-item-ph"><Headphones size={18} /></div>}
                <div>
                  <p>{e.title}</p>
                  <span>{e.author}{e.duration_sec ? ` · ${fmtDur(e.duration_sec)}` : ""}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="album-empty">这一间还空着。回内容库，把想放的期「移到专辑」里来。</p>
        )
      )}

      {tab === "related" && (
        <div className="album-panel">
          <div className="panel-head"><h2><Network size={16} /> 关联专辑</h2></div>
          {relatedTopics.length ? (
            <div className="album-related">
              {relatedTopics.map(({ topic: t, overlap }) => (
                <button key={t.id} className="album-rel-card" onClick={() => onOpenTopic(t.id)} style={{ borderColor: t.color || "#7d6bab" }}>
                  <span className="arc-name"><i style={{ background: t.color || "#7d6bab" }} />{t.name}</span>
                  <span className="arc-meta">
                    {episodes.filter((e) => e.topic_id === t.id).length} 期
                    {overlap.length ? ` · 共享 ${overlap.slice(0, 2).join("、")}` : ""}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="album-empty">还没有关联。等不同专辑里的期有了逐字稿，共同的词会把它们连起来。</p>
          )}
        </div>
      )}
    </div>
  );
}
