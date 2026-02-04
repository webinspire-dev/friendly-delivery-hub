import { supabase } from '@/integrations/supabase/client';

type EventType = 'profile_view' | 'whatsapp_click' | 'call_click';

export const trackEvent = async (courierId: string, eventType: EventType) => {
  try {
    const { error } = await supabase
      .from('courier_analytics')
      .insert({
        courier_id: courierId,
        event_type: eventType,
        user_agent: navigator.userAgent,
      });

    if (error) {
      console.error('Error tracking event:', error);
    }
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};

export const useAnalytics = () => {
  const trackProfileView = (courierId: string) => trackEvent(courierId, 'profile_view');
  const trackWhatsAppClick = (courierId: string) => trackEvent(courierId, 'whatsapp_click');
  const trackCallClick = (courierId: string) => trackEvent(courierId, 'call_click');

  return {
    trackProfileView,
    trackWhatsAppClick,
    trackCallClick,
  };
};
