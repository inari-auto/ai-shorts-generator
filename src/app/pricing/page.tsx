import Link from "next/link";
import { readPublicSupabaseEnv } from "@/lib/supabase/env";
import { firstSearchParam } from "@/lib/search-params";
import { createClient } from "@/lib/supabase/server";
import { CheckoutButton } from "@/components/CheckoutButton";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const canceled = firstSearchParam(sp.canceled);
  const env = readPublicSupabaseEnv();
  let user: { id: string; email?: string | null } | null = null;
  if (env) {
    const supabase = await createClient();
    const {
      data: { user: u },
    } = await supabase.auth.getUser();
    user = u;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
          Pricing
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          シンプルな料金
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400">
          Stripe Checkout でサブスクリプション決済。Webhook で Supabase の
          契約状態を更新します（最小構成）。
        </p>
      </div>

      {!env ? (
        <p className="mx-auto mt-8 max-w-2xl rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-100">
          ログイン連携のため、先に{" "}
          <code className="rounded bg-black/40 px-1">.env.local</code> に
          Supabase の URL / anon key を設定してください。
        </p>
      ) : null}

      {canceled ? (
        <p className="mx-auto mt-8 max-w-lg rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-center text-sm text-zinc-300">
          チェックアウトがキャンセルされました。
        </p>
      ) : null}

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <article className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950/60 p-8">
          <h2 className="text-lg font-semibold text-white">Free</h2>
          <p className="mt-2 text-sm text-zinc-400">
            ログインとダッシュボード閲覧。台本生成は Pro が必要です。
          </p>
          <p className="mt-8 text-4xl font-semibold text-white">
            ¥0
            <span className="text-base font-normal text-zinc-500">/月</span>
          </p>
          <ul className="mt-8 flex-1 space-y-3 text-sm text-zinc-300">
            <li>マジックリンク認証</li>
            <li>料金ページからアップグレード</li>
          </ul>
          <Link
            href={env && user ? "/dashboard" : "/login"}
            className="mt-8 block rounded-xl border border-zinc-700 py-3 text-center text-sm font-medium text-white hover:border-zinc-500"
          >
            {env && user ? "ダッシュボードへ" : "無料でログイン"}
          </Link>
        </article>

        <article className="relative flex flex-col rounded-2xl border border-white/20 bg-gradient-to-b from-zinc-900 to-black p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
          <span className="absolute right-6 top-6 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
            Popular
          </span>
          <h2 className="text-lg font-semibold text-white">Pro</h2>
          <p className="mt-2 text-sm text-zinc-400">
            30秒台本・タイトル・CTA の一括生成（OpenAI）。金額は Stripe
            ダッシュボードの Price に合わせてください。
          </p>
          <p className="mt-8 text-4xl font-semibold text-white">
            Stripe
            <span className="text-base font-normal text-zinc-500">
              {" "}
              で設定
            </span>
          </p>
          <ul className="mt-8 flex-1 space-y-3 text-sm text-zinc-200">
            <li>ジャンル別のショート最適化プロンプト</li>
            <li>サブスク状態に応じた API ガード</li>
            <li>Webhook で契約同期</li>
          </ul>
          {env && user ? (
            <div className="mt-8">
              <CheckoutButton />
            </div>
          ) : (
            <Link
              href="/login"
              className="mt-8 block rounded-xl bg-white py-3 text-center text-sm font-semibold text-black hover:bg-zinc-200"
            >
              ログインして申し込む
            </Link>
          )}
        </article>
      </div>

      <p className="mt-12 text-center text-xs text-zinc-600">
        <code className="rounded bg-zinc-900 px-1 py-0.5">STRIPE_PRICE_ID_PRO</code>{" "}
        にサブスクリプション用 Price ID を設定してください。
      </p>
    </div>
  );
}
