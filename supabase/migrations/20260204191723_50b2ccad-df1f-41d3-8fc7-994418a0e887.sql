-- Create courier_profiles table to store courier information
CREATE TABLE public.courier_profiles (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    city TEXT,
    vehicle_type TEXT DEFAULT 'moto',
    bio TEXT,
    avatar_url TEXT,
    is_available BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    total_deliveries INTEGER DEFAULT 0,
    rating DECIMAL(2, 1) DEFAULT 5.0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.courier_profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for courier access
CREATE POLICY "Public can view courier profiles" 
ON public.courier_profiles 
FOR SELECT 
USING (true);

CREATE POLICY "Couriers can insert their own profile" 
ON public.courier_profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Couriers can update their own profile" 
ON public.courier_profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_courier_profiles_updated_at
BEFORE UPDATE ON public.courier_profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();