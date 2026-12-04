import { createClient } from "@supabase/supabase-js";

import { brokeredPreviewStorage } from "@/integrations/supabase/previewAuthStorage";
import type { Database } from "@/integrations/supabase/types";

const SUPABASE_URL = "https://mmvnwlolvwiuwwlfsvwb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_wJ5OiNQLH00-QXYtS8aFDQ_fbSi-TIg";

// In the browser, talk to Supabase through this site's /api/sb relay: some admin
// networks block the Supabase domain, which left sign-in stuck.
const baseUrl = typeof window === "undefined" ? SUPABASE_URL : `${window.location.origin}/api/sb`;

export const adminSupabase = createClient<Database>(baseUrl, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: brokeredPreviewStorage(),
    storageKey: "air-thanlwin-admin-auth",
    persistSession: true,
    autoRefreshToken: true,
  },
});
