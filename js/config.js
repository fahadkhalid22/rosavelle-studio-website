/**
 * ROSAVELLE STUDIO — Centralized Studio Configuration & Planned Backend Hook
 * Replace placeholder values below with verified production details before launch.
 */
window.ROSAVELLE_CONFIG = {
  studioName: 'ROSAVELLE STUDIO',
  tagline: 'Where Beauty Meets Elegance',
  // Demo / Placeholder contact channels (do not represent live public lines until configured)
  phoneDisplay: '+92 (000) 000-0000 [Demo Placeholder]',
  phoneHref: '#phone-config-pending',
  whatsappNumber: '923000000000', // Placeholder international format without '+'
  whatsappDisplay: '+92 300-0000000 [Demo Placeholder]',
  whatsappDefaultText: 'Hello ROSAVELLE STUDIO, I would like to inquire about an appointment or consultation.',
  emailDisplay: 'concierge@rosavelle-demo.example',
  emailHref: 'mailto:concierge@rosavelle-demo.example?subject=Studio%20Inquiry%20%E2%80%94%20ROSAVELLE%20STUDIO',
  addressLabel: 'Studio Location Pending Official Launch Announcement (Lahore, Pakistan — Illustrative)',
  hours: [
    { days: 'Tuesday – Saturday', time: '11:00 AM – 8:00 PM (Illustrative)' },
    { days: 'Sunday', time: '12:00 PM – 7:00 PM (Illustrative)' },
    { days: 'Monday', time: 'By Private Bridal Appointment Only' }
  ],
  // Planned Backend Architecture Adapter (Supabase / REST Endpoint Placeholder)
  backend: {
    provider: 'Supabase (Planned Integration)',
    endpointConfigured: false,
    tableName: 'contact_inquiries',
    /**
     * Submits validated inquiry payload to the planned backend adapter.
     * Returns an explicit status object so the UI never falsely claims persistence
     * before the backend endpoint is configured and verified.
     */
    async submitInquiry(payload) {
      if (!this.endpointConfigured) {
        return {
          persisted: false,
          mode: 'client-validation-preview',
          referenceId: 'RSV-PREVIEW-' + Math.floor(1000 + Math.random() * 9000),
          payload
        };
      }
      // Production Supabase REST / Edge Function hook goes here once keys are configured
      throw new Error('Backend endpoint not yet initialized.');
    }
  }
};
