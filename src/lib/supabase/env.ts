/** Shared Supabase public env (URL + anon key). Trims whitespace. */
export function readPublicSupabaseEnv(): {
  url: string;
  anonKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;

  if (
    process.env.NODE_ENV === "development" &&
    anonKey.startsWith("sb_publishable_")
  ) {
    console.warn(
      "[ShortScript] NEXT_PUBLIC_SUPABASE_ANON_KEY に Publishable キー（sb_publishable_…）が入っています。@supabase/ssr は従来の JWT 形式の anon キー（eyJ…）を想定しています。Dashboard → Project Settings → API Keys →「Legacy anon / service_role」タブなどで anon（public）JWT をコピーしてください。",
    );
  } else if (
    process.env.NODE_ENV === "development" &&
    !anonKey.startsWith("eyJ")
  ) {
    console.warn(
      "[ShortScript] NEXT_PUBLIC_SUPABASE_ANON_KEY が eyJ で始まりません。Supabase の anon（JWT）キーかどうか確認してください。",
    );
  }

  return { url, anonKey };
}

export const SUPABASE_API_SETTINGS_URL =
  "https://supabase.com/dashboard/project/_/settings/api";
