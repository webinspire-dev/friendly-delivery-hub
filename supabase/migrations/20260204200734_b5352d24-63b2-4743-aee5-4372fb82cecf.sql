-- Create app_role enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- Create user_roles table for admin access
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles (prevents RLS recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS policies for user_roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Only admins can manage roles"
ON public.user_roles FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Add is_blocked column to courier_profiles
ALTER TABLE public.courier_profiles 
ADD COLUMN is_blocked BOOLEAN DEFAULT false;

-- Create courier_analytics table for tracking views and clicks
CREATE TABLE public.courier_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    courier_id UUID REFERENCES public.courier_profiles(id) ON DELETE CASCADE NOT NULL,
    event_type TEXT NOT NULL CHECK (event_type IN ('profile_view', 'whatsapp_click', 'call_click')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    visitor_ip TEXT,
    user_agent TEXT
);

-- Enable RLS on courier_analytics
ALTER TABLE public.courier_analytics ENABLE ROW LEVEL SECURITY;

-- Allow public to insert analytics (for tracking)
CREATE POLICY "Anyone can insert analytics"
ON public.courier_analytics FOR INSERT
WITH CHECK (true);

-- Only admins can view analytics
CREATE POLICY "Only admins can view analytics"
ON public.courier_analytics FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Create view for aggregated analytics per courier
CREATE OR REPLACE VIEW public.courier_stats AS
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

-- Allow admins to update courier_profiles (for blocking)
CREATE POLICY "Admins can update any courier profile"
ON public.courier_profiles FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));