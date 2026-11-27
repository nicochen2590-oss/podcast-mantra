import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  // 没配环境变量时用写在代码里的公开只读凭证兜底，避免整站 500
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://aoaujvcrtvnauxdrtuuz.supabase.co";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    || process.env.NEXT_PUBLIC_SUPABASE_KEY
    || "sb_publishable_Td_y7jeM4TgF7DqmXHK1Mg_96I4eo27";

  return createServerClient(
    url,
    key,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Component 里 set 会失败，由 proxy.ts 负责刷新 cookie
          }
        },
      },
    }
  );
}
