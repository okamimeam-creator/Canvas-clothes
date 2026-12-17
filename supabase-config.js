// Browser-safe Supabase configuration. Only the publishable key belongs here.
// Secret/service-role keys must stay in Vercel server environment variables.
window.CANVAS_CLOTHES_SUPABASE = Object.freeze({
  url: 'https://poopkwdswwyzfpvocmpr.supabase.co',
  publishableKey: 'sb_publishable_D6t-hN_Wslur4r0YX5zZkw_kec092xM'
});

if (window.supabase?.createClient) {
  window.ccSupabase = window.supabase.createClient(
    window.CANVAS_CLOTHES_SUPABASE.url,
    window.CANVAS_CLOTHES_SUPABASE.publishableKey,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
  );
}
