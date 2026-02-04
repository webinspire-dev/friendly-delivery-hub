-- Create cities table
CREATE TABLE public.cities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    name_ar TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;

-- Everyone can read active cities
CREATE POLICY "Anyone can view active cities"
ON public.cities FOR SELECT
USING (is_active = true);

-- Admins can manage cities
CREATE POLICY "Admins can manage cities"
ON public.cities FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Insert default cities
INSERT INTO public.cities (name, name_ar) VALUES
('casablanca', 'الدار البيضاء'),
('rabat', 'الرباط'),
('marrakech', 'مراكش'),
('fes', 'فاس'),
('tanger', 'طنجة'),
('agadir', 'أكادير'),
('meknes', 'مكناس'),
('oujda', 'وجدة'),
('kenitra', 'القنيطرة'),
('tetouan', 'تطوان'),
('safi', 'آسفي'),
('el_jadida', 'الجديدة'),
('nador', 'الناظور'),
('beni_mellal', 'بني ملال');