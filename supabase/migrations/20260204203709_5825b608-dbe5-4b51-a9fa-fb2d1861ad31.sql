-- Create blacklist table for couriers to track unreliable clients
CREATE TABLE public.courier_blacklist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    courier_id UUID NOT NULL REFERENCES public.courier_profiles(id) ON DELETE CASCADE,
    phone_number TEXT NOT NULL,
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(courier_id, phone_number)
);

-- Enable RLS
ALTER TABLE public.courier_blacklist ENABLE ROW LEVEL SECURITY;

-- Couriers can view their own blacklist
CREATE POLICY "Couriers can view their own blacklist"
ON public.courier_blacklist
FOR SELECT
USING (
    courier_id IN (
        SELECT id FROM public.courier_profiles WHERE user_id = auth.uid()
    )
);

-- Couriers can add to their own blacklist
CREATE POLICY "Couriers can add to their blacklist"
ON public.courier_blacklist
FOR INSERT
WITH CHECK (
    courier_id IN (
        SELECT id FROM public.courier_profiles WHERE user_id = auth.uid()
    )
);

-- Couriers can delete from their own blacklist
CREATE POLICY "Couriers can delete from their blacklist"
ON public.courier_blacklist
FOR DELETE
USING (
    courier_id IN (
        SELECT id FROM public.courier_profiles WHERE user_id = auth.uid()
    )
);

-- Admins can view all blacklist entries
CREATE POLICY "Admins can view all blacklist entries"
ON public.courier_blacklist
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Create a view to count how many times each phone number has been blacklisted
CREATE OR REPLACE VIEW public.blacklist_stats AS
SELECT 
    phone_number,
    COUNT(*) as report_count,
    array_agg(DISTINCT reason) FILTER (WHERE reason IS NOT NULL) as reasons,
    MIN(created_at) as first_reported_at,
    MAX(created_at) as last_reported_at
FROM public.courier_blacklist
GROUP BY phone_number;

-- Grant access to the view
GRANT SELECT ON public.blacklist_stats TO authenticated;