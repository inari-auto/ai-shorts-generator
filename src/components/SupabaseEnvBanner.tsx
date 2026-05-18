import Link from "next/link";
import {
  readPublicSupabaseEnv,
  SUPABASE_API_SETTINGS_URL,
} from "@/lib/supabase/env";

export async function SupabaseEnvBanner() {
  if (readPublicSupabaseEnv()) return null;

  return (
    <div className="border-b border-amber-500/25 bg-amber-950/50 px-4 py-2.5 text-center text-xs leading-relaxed text-amber-100/95">
      <strong className="text-amber-50">Supabase 未設定:</strong>{" "}
      プロジェクト直下の{" "}
      <code className="rounded bg-black/50 px-1">.env.local</code> に{" "}
      <code className="rounded bg-black/50 px-1">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
      と{" "}
      <code className="rounded bg-black/50 px-1">
        NEXT_PUBLIC_SUPABASE_ANON_KEY
      </code>{" "}
      を入れ、開発サーバーを再起動してください。{" "}
      <a
        href={SUPABASE_API_SETTINGS_URL}
        target="_blank"
        rel="noreferrer"
        className="font-medium text-white underline"
      >
        API 設定
      </a>
      {" · "}
      <Link href="/login" className="text-white underline">
        ログイン
      </Link>
    </div>
  );
}
