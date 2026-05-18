import Link from "next/link";
import { readPublicSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const env = readPublicSupabaseEnv();
  let user: { id: string } | null = null;
  if (env) {
    const supabase = await createClient();
    const {
      data: { user: u },
    } = await supabase.auth.getUser();
    user = u;
  }

  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-zinc-900">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/40 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
            ShortScript
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            YouTubeショート用
            <br />
            AI台本を、数秒で。
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            テーマとジャンルを選ぶだけ。約30秒のナレーション想定台本に加え、
            タイトル案と CTA まで一括生成します。
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {env && user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                ダッシュボード
              </Link>
            ) : env ? (
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                無料で始める
              </Link>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-500">
                先に Supabase を設定
              </span>
            )}
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-200 hover:border-zinc-500"
            >
              料金を見る
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-3 sm:px-6 lg:px-8">
        {[
          {
            t: "ジャンル最適化",
            d: "雑学・ビジネス・HowTo などプリセットから選び、視聴維持向けの語り口に寄せます。",
          },
          {
            t: "30秒構成",
            d: "フック→本編→締めの流れを意識し、読み上げ想定の長さに抑えます。",
          },
          {
            t: "タイトル & CTA",
            d: "クリック向けタイトル案と、登録・いいね誘導の CTA を同時に出力。",
          },
        ].map((item) => (
          <div
            key={item.t}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/50 p-6"
          >
            <h2 className="text-sm font-semibold text-white">{item.t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {item.d}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
