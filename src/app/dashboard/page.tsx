import Link from "next/link";
import { redirect } from "next/navigation";
import { readPublicSupabaseEnv, SUPABASE_API_SETTINGS_URL } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { ScriptWorkspace } from "./ScriptWorkspace";
import { signOut } from "./actions";

export default async function DashboardPage() {
  if (!readPublicSupabaseEnv()) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-8">
          <h1 className="text-xl font-semibold text-white">
            Supabase が未設定です
          </h1>
          <p className="mt-3 text-sm text-amber-100/90">
            <code className="rounded bg-black/40 px-1">.env.local</code>{" "}
            に URL と anon key を設定し、サーバーを再起動してください。
          </p>
          <a
            href={SUPABASE_API_SETTINGS_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm text-white underline"
          >
            API 設定を開く
          </a>
          <p className="mt-8">
            <Link href="/" className="text-sm text-zinc-400 underline">
              トップへ
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("subscription_status")
    .eq("id", user.id)
    .maybeSingle();

  const subscriptionStatus = profile?.subscription_status ?? null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Dashboard
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            ショート台本スタジオ
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            テーマとジャンルを選ぶと、約30秒のナレーション想定台本・タイトル案・CTAをまとめて生成します。
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              subscriptionStatus === "active"
                ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                : "bg-zinc-800 text-zinc-300 ring-1 ring-zinc-700"
            }`}
          >
            {subscriptionStatus === "active" ? "Pro" : "Free"}
          </span>
          <Link
            href="/pricing"
            className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-500"
          >
            料金を見る
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white"
            >
              ログアウト
            </button>
          </form>
        </div>
      </div>

      {profileError ? (
        <p className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
          プロフィール情報の取得に失敗しました。Supabase の{" "}
          <code className="rounded bg-black/40 px-1">profiles</code>{" "}
          テーブルとマイグレーションを確認してください。
        </p>
      ) : null}

      <div className="mt-10">
        <ScriptWorkspace subscriptionStatus={subscriptionStatus} />
      </div>
    </div>
  );
}
