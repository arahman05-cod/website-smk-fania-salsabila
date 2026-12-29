// Import Supabase JS dari CDN
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Ganti dengan nilai dari Project Settings -> API di Supabase Anda
const SUPABASE_URL = "https://uakkpuughedmtwbkteft.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_pQtAezB27BCAuSINV_NAuA_QSii9dKY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);