import Link from "next/link";
import { readPublicSupabaseEnv, SUPABASE_API_SETTINGS_URL } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function SiteHeader() {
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
    <header className="sticky top-0 z-40 border-b border-zinc-900/80 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-white"
        >
          ShortScript
        </Link>
        <nav className="flex items-center gap-6 text-sm text-zinc-400">
          <Link href="/pricing" className="hover:text-white">
            料金
          </Link>
          {!env ? (
            <a
              href={SUPABASE_API_SETTINGS_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-amber-500/40 px-3 py-1.5 text-xs font-medium text-amber-200 hover:border-amber-400"
            >
              Supabase 設定
            </a>
          ) : user ? (
            <Link href="/dashboard" className="hover:text-white">
              ダッシュボード
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-zinc-200"
            >
              ログイン
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
