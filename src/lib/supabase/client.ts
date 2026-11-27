import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://aoaujvcrtvnauxdrtuuz.supabase.co";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ?? process.env.NEXT_PUBLIC_SUPABASE_KEY
    ?? "sb_publishable_Td_y7jeM4TgF7DqmXHK1Mg_96I4eo27";
  return createBrowserClient(url, key);
}
