-- Fix security definer view by recreating with security_invoker
DROP VIEW IF EXISTS public.blacklist_stats;

CREATE VIEW public.blacklist_stats
WITH (security_invoker = on) AS
SELECT 
    phone_number,
    COUNT(*) as report_count,
    array_agg(DISTINCT reason) FILTER (WHERE reason IS NOT NULL) as reasons,
    MIN(created_at) as first_reported_at,
    MAX(created_at) as last_reported_at
FROM public.courier_blacklist
GROUP BY phone_number;