"use client";

import { useState } from "react";
import Link from "next/link";
import { VIDEO_GENRES, type VideoGenreId } from "@/lib/video-genres";

type GenResult = {
  title: string;
  script: string;
  cta: string;
};

export function ScriptWorkspace({
  subscriptionStatus,
}: {
  subscriptionStatus: string | null;
}) {
  const [theme, setTheme] = useState("");
  const [genreId, setGenreId] = useState<VideoGenreId>("trivia");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isPro = subscriptionStatus === "active";

  async function onGenerate() {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: theme.trim(), genreId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          typeof data.error === "string" ? data.error : "生成に失敗しました。",
        );
        return;
      }
      setResult(data as GenResult);
    } catch {
      setError("通信エラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      {!isPro ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
          現在は Free プランです。台本生成は{" "}
          <Link href="/pricing" className="font-medium underline">
            Pro
          </Link>{" "}
          のご利用が必要です（開発時は{" "}
          <code className="rounded bg-black/40 px-1">
            SHORTSCRIPT_DEV_BYPASS_SUBSCRIPTION=true
          </code>{" "}
          で検証可）。
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            入力
          </h2>
          <label className="block text-sm text-zinc-300">
            テーマ
            <textarea
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              rows={4}
              placeholder="例: 朝5分の習慣で集中力が上がる理由"
              className="mt-2 w-full resize-y rounded-xl border border-zinc-800 bg-black px-3 py-2 text-zinc-100 outline-none ring-zinc-600 placeholder:text-zinc-600 focus:ring-2"
            />
          </label>
          <label className="block text-sm text-zinc-300">
            動画ジャンル
            <select
              value={genreId}
              onChange={(e) =>
                setGenreId(e.target.value as VideoGenreId)
              }
              className="mt-2 w-full rounded-xl border border-zinc-800 bg-black px-3 py-2 text-zinc-100 outline-none focus:ring-2 focus:ring-zinc-600"
            >
              {VIDEO_GENRES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => void onGenerate()}
            disabled={loading || !theme.trim()}
            className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "生成中…" : "30秒台本・タイトル・CTAを生成"}
          </button>
          {error ? (
            <p className="text-sm text-red-400">{error}</p>
          ) : null}
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
          <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            出力
          </h2>
          {!result ? (
            <p className="text-sm leading-relaxed text-zinc-500">
              左のフォームからテーマとジャンルを選び、生成を実行してください。
            </p>
          ) : (
            <div className="space-y-6">
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  タイトル案
                </h3>
                <p className="mt-2 text-lg font-semibold text-white">
                  {result.title}
                </p>
              </section>
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  30秒台本
                </h3>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
                  {result.script}
                </p>
              </section>
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  CTA
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  {result.cta}
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
