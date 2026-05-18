import { createBrowserClient } from "@supabase/ssr";
import { readPublicSupabaseEnv, SUPABASE_API_SETTINGS_URL } from "@/lib/supabase/env";

export function createClient() {
  const env = readPublicSupabaseEnv();
  if (!env) {
    throw new Error(
      `Supabase の接続情報がありません。プロジェクト直下に .env.local を作成し、NEXT_PUBLIC_SUPABASE_URL と NEXT_PUBLIC_SUPABASE_ANON_KEY を設定してから開発サーバーを再起動してください（設定場所: ${SUPABASE_API_SETTINGS_URL}）。`,
    );
  }
  return createBrowserClient(env.url, env.anonKey);
}
