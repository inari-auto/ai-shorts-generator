import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { readPublicSupabaseEnv, SUPABASE_API_SETTINGS_URL } from "@/lib/supabase/env";

export async function createClient() {
  const env = readPublicSupabaseEnv();
  if (!env) {
    throw new Error(
      `Supabase の接続情報がありません。プロジェクト直下に .env.local を作成し、NEXT_PUBLIC_SUPABASE_URL と NEXT_PUBLIC_SUPABASE_ANON_KEY を設定してから開発サーバーを再起動してください（設定場所: ${SUPABASE_API_SETTINGS_URL}）。`,
    );
  }

  const cookieStore = await cookies();

  return createServerClient(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          /* Server Component */
        }
      },
    },
  });
}
