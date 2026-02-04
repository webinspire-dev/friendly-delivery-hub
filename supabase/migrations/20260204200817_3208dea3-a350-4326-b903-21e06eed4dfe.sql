-- Fix security definer view by using security invoker
DROP VIEW IF EXISTS public.courier_stats;

CREATE OR REPLACE VIEW public.courier_stats
WITH (security_invoker = on) AS
SELECT 
    cp.id as courier_id,
    cp.full_name,
    cp.city,
    cp.is_available,
    cp.is_blocked,
    cp.is_verified,
    cp.created_at,
    COALESCE(SUM(CASE WHEN ca.event_type = 'profile_view' THEN 1 ELSE 0 END), 0) as profile_views,
    COALESCE(SUM(CASE WHEN ca.event_type = 'whatsapp_click' THEN 1 ELSE 0 END), 0) as whatsapp_clicks,
    COALESCE(SUM(CASE WHEN ca.event_type = 'call_click' THEN 1 ELSE 0 END), 0) as call_clicks
FROM public.courier_profiles cp
LEFT JOIN public.courier_analytics ca ON cp.id = ca.courier_id
GROUP BY cp.id, cp.full_name, cp.city, cp.is_available, cp.is_blocked, cp.is_verified, cp.created_at;